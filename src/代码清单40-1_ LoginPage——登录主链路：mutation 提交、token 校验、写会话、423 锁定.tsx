// ……（省略：头注释与 import 区，见仓库原文 1-43 行；头注释里的 OAuth 2.0 授权码模式说明，40.3 节展开）……

  const loginMut = useSessionsLogin();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!loginClientId) {
      toast.error("缺少 clientId：请通过 OAuth 跳转访问，或配置 VITE_LOGIN_CLIENT_ID");
      return;
    }
    setSubmitting(true);
    try {
      const res = await loginMut.mutateAsync({
        data: { username, password, clientId: loginClientId },
      });
      const { accessToken, refreshToken } = res.data;
      if (!accessToken || !refreshToken) {
        toast.error("登录响应缺少 token，请联系管理员");
        return;
      }
      login({
        accessToken,
        refreshToken,
        userId: res.data.user?.id ?? "",
        username,
        email: res.data.user?.email,
        currentTenantId: res.data.availableTenants?.[0]?.tenantId ?? "",
      });
      setTimeout(() => {
        // ……（省略：OAuth code 回跳与跳板分支，见仓库原文 161-202 行，40.3 节展开）……
        navigate("/tenants");
      }, 0);
    } catch (err) {
      const apiErr = toApiError(err);
      // M01.F04.I02 - 423 = 失败 5 次锁定（后端 15min 自动解锁）
      const msg =
        apiErr.status === 423
          ? "账号已被锁定，请 15 分钟后再试"
          : apiErr.status === 401
            ? "用户名或密码错误"
            : apiErr.status === 0
              ? // 显示实际请求目标（选择器可切，env 标签会误导）：未选择 = env 默认
                `后端不可达（${getSelectedBackend() || `${apiMode}·env 默认`}）：${apiErr.message}`
              : apiErr.message;
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  }