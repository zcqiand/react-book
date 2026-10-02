  // B 方案：clientId 取 ?client_id= ?? env（saas-console 自身应用）。
  // 禁 fallback 到 demo 字面量（ADR-0019）——缺即拒，不猜。
  const loginClientId = useMemo(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("client_id");
    if (fromUrl) return fromUrl;
    const fromEnv = (import.meta.env.VITE_LOGIN_CLIENT_ID ?? "").trim();
    if (fromEnv) return fromEnv;
    return "";
  }, []);
  const authorizeMut = useOAuthAuthorize();
  // ……（省略：oauthReturn state 声明，见仓库原文 56-62 行）……

  // 解析 OAuth 2.0 authorize 回跳：?code=&redirect_uri=&state=
  // 用 window.location.search 直接读，不依赖路由的 query 时序。
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const oauthCode = sp.get("code");
    const oauthRedirect = sp.get("redirect_uri");
    if (oauthCode && oauthRedirect) {
      setOauthReturn({ redirectUri: oauthRedirect, code: oauthCode, state: sp.get("state") ?? "" });
    }
  }, []);

  // RFC 6749 §4.1.2：授权码回跳不依赖 onSubmit —— 资源所有者已登录（saas session
  // 已在）时无需再认证，解析出 code+redirect_uri 即刻回跳。否则已登录用户落在
  // 登录页没表单可提交，code 永远回不到 RP。
  useEffect(() => {
    if (!oauthReturn) return;
    try {
      const target = new URL(oauthReturn.redirectUri);
      target.searchParams.set("code", oauthReturn.code);
      if (oauthReturn.state) target.searchParams.set("state", oauthReturn.state);
      window.location.href = target.toString();
    } catch (err) {
      console.error("[SSO/login] auto oauth redirect failed:", err);
    }
  }, [oauthReturn]);

  // 2026-08-29 OAuth 2.0 跳板场景: lab RP 跳过来 ?redirect_uri=&state=&client_id=
  // (无 ?code=,因为 lab 后端不再代理调 saas authorize),已登录用户必须主动调
  // saas /api/v1/oauth/authorize 拿 code 跳回 RP。RFC 6749 §4.1.1: 资源所有者
  // 已 saas 登录 → authorize 端点用 session.UserId 签 code 绑 user/tenant
  // ……（省略：saas-aspnetcore 修正说明与 race fix 注释，见仓库原文 94-101 行）……
  useEffect(() => {
    if (oauthReturn) return; // 已有 code,走上面的回跳逻辑
    const sp = new URLSearchParams(window.location.search);
    if (sp.get("code") && sp.get("redirect_uri")) return; // code 回跳 — useEffect 2 接管
    const redirectUri = sp.get("redirect_uri");
    const state = sp.get("state") ?? "";
    const clientId = sp.get("client_id") ?? "";
    if (!redirectUri || !clientId) return; // 非 OAuth 跳板 URL
    if (!isAuthenticated) return; // 未登录,显示表单让用户输密码
    void (async () => {
      try {
        const res = await authorizeMut.mutateAsync({
          data: {
            clientId,
            redirectUri,
            responseType: "code",
            scope: "lab.read lab.write",
            state,
          },
        });
        const target = new URL(redirectUri);
        target.searchParams.set("code", res.data.code);
        if (state) target.searchParams.set("state", state);
        window.location.href = target.toString();
      } catch (err) {
        console.error("[SSO/login] oauth authorize (logged-in user) failed:", err);
        // 留在登录页让用户手动重试输密码
      }
    })();
  }, [oauthReturn, isAuthenticated, currentTenantId, authorizeMut]);