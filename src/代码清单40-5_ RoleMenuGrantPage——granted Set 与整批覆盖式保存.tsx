  const [granted, setGranted] = useState<Set<string>>(new Set());
  // ……（省略：tenantQ 租户详情，见仓库原文 27-29 行）……

  // 平台所有 client 下的菜单，按 client 分组（每张 Card 独立 menus，勿共享）
  const appsQ = useAdminClientsListClients();
  const apps = appsQ.data?.data?.items ?? [];
  const groupsQ = useQuery({
    // app 寻址统一 code 形（clientId）：真后端按 client_id 列查，行 UUID 会 404
    queryKey: ["roleMenuGrantAllGroups", tenantId, roleId, apps.map((a) => a.clientId).join(",")],
    queryFn: async () => {
      const items = apps;
      return Promise.all(
        items.map(async (a) => ({
          appCode: a.clientId,
          appName: a.clientName,
          menus: (await clientMenusListSysMenus(a.clientId)).data,
        })),
      );
    },
    enabled: !!tenantId && !!roleId && apps.length > 0,
  });

  const grantQ = useQuery({
    queryKey: ["tenantRoleMenusListSysRoleMenus", tenantId, roleId],
    queryFn: async () =>
      (await tenantRoleMenusListSysRoleMenus(tenantId!, roleId!, { clientId: "" })).data,
    enabled: !!tenantId && !!roleId,
  });

  useEffect(() => {
    if (grantQ.data) setGranted(new Set(grantQ.data.menuIds));
  }, [grantQ.data]);

  const saveMut = useMutation({
    mutationFn: (menuIds: string[]) =>
      tenantRoleMenusSetSysRoleMenus(tenantId!, roleId!, { menuIds }, { clientId: "" }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["tenantRoleMenusListSysRoleMenus", tenantId, roleId] });
      toast.success("菜单授权已保存");
    },
    onError: (err) => toast.error(`保存失败：${toApiError(err).message}`),
  });

  function toggle(id: string) {
    setGranted((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }