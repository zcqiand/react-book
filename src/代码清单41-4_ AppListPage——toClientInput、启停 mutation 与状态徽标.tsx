function toClientInput(values: Record<string, any>): ClientCreateInput {
  return {
    // 契约 CreateOAuthClientRequest 必填：clientId/clientName/clientSecret/grantTypes/redirectUris
    clientId: String(values.clientId ?? "").trim(),
    clientName: String(values.clientName ?? "").trim(),
    clientSecret: `sec-${Math.random().toString(36).slice(2, 14)}`,
    grantTypes: "authorization_code,client_credentials",
    redirectUris: "",
    scopes: values.scopesText
      ? String(values.scopesText)
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
          .join(",")
      : "",
    status: Number(values.status ?? 1),
    // 行扩展列：msw PATCH Object.assign 持久化；POST 创建时 msw/真后端忽略
    icon: values.icon ? String(values.icon) : undefined,
    sortOrder: Number(values.sortOrder ?? 0),
    isFirstParty: Boolean(values.isFirstParty),
  };
}

// ……（省略：list 查询与 create/update/delete 三个 mutation，见仓库原文 136-167 行）……

  const statusMut = useMutation({
    mutationFn: ({ appId, active }: { appId: string; active: boolean }) =>
      adminClientsSetClientStatus(appId, { status: active ? 1 : 0 }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["adminClientsListClients"] });
      toast.success("状态已切换");
    },
    onError: (err) => toast.error(`状态切换失败：${toApiError(err).message}`),
  });

// ……（省略：行渲染的其余列，见仓库原文 216-225 行）……

                      <StatusBadge status={statusIsActive(a.status) ? "active" : "suspended"} />