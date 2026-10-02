  const { tenantId } = useParams<{ tenantId: string }>();
  const qc = useQueryClient();
  const tenantQ = useAdminTenantsGetTenant(tenantId!, { query: { enabled: !!tenantId } });
  const tenant = tenantQ.data?.data ?? null;

  const list = useQuery<TenantApplication[]>({
    queryKey: ["tenantApplicationsListTenantApplications", tenantId],
    queryFn: async () => (await tenantApplicationsListTenantApplications(tenantId!)).data.items,
    enabled: !!tenantId,
  });

  const subscribeMut = useMutation({
    mutationFn: (body: SubscribeTenantApplicationRequest) =>
      tenantApplicationsSubscribeTenantApplication(tenantId!, body),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["tenantApplicationsListTenantApplications", tenantId] });
      toast.success("应用已订阅");
    },
    onError: (err) => toast.error(`订阅失败：${toApiError(err).message}`),
  });

  const updateMut = useMutation({
    mutationFn: ({ clientId, data }: { clientId: string; data: UpdateTenantApplicationRequest }) =>
      tenantApplicationsUpdateTenantApplication(tenantId!, clientId, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["tenantApplicationsListTenantApplications", tenantId] });
      toast.success("订阅已更新");
    },
    onError: (err) => toast.error(`更新失败：${toApiError(err).message}`),
  });

  const removeMut = useMutation({
    mutationFn: (clientId: string) =>
      tenantApplicationsRemoveTenantApplication(tenantId!, clientId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["tenantApplicationsListTenantApplications", tenantId] });
      toast.success("订阅已取消");
    },
    onError: (err) => toast.error(`取消失败：${toApiError(err).message}`),
  });