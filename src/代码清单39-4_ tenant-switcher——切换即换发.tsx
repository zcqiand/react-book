  const membershipsQ = useQuery({
    queryKey: ["meListMyTenants"],
    queryFn: async () => (await meListMyTenants({ clientId: "" })).data,
  });
  const tenantsQ = useQuery({
    queryKey: ["adminTenantsListTenants"],
    queryFn: async () => (await adminTenantsListTenants()).data.items,
  });

  const memberships = membershipsQ.data ?? [];
  const nameById = new Map((tenantsQ.data ?? []).map((t) => [t.id, t.name]));
  const tenantKeyById = new Map((tenantsQ.data ?? []).map((t) => [t.id, t.tenantKey]));

  async function onSwitch(tenantId: string) {
    try {
      const res = await meSwitchTenant(tenantId, { clientId: "" });
      setTenant(tenantId, null, res.data.accessToken);
      navigate(`/tenants/${tenantId}/members`);
    } catch (err) {
      const apiErr = toApiError(err);
      toast.error(
        apiErr.status === 404 ? "该租户不存在或你不是其成员" : `切换失败：${apiErr.message}`,
      );
    }
  }