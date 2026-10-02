const FIELDS: FieldDef[] = [
  { name: "roleCode", label: "Code", required: true, placeholder: "admin" },
  { name: "roleName", label: "名称", required: true, placeholder: "管理员" },
];

const EDIT_FIELDS = FIELDS.filter((f) => f.name !== "roleCode");

// ……（省略：组件声明、useParams 与租户详情查询，见仓库原文 41-46 行）……

  const list = useQuery<SysRole[]>({
    queryKey: ["tenantRolesListSysRoles", tenantId],
    queryFn: async () => (await tenantRolesListSysRoles(tenantId!, { clientId: "" })).data.items,
    enabled: !!tenantId,
  });

  const createMut = useMutation({
    mutationFn: (data: CreateSysRoleRequest) => tenantRolesCreateSysRole(tenantId!, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["tenantRolesListSysRoles", tenantId] });
      toast.success("角色已创建");
    },
    onError: (err) => toast.error(`创建失败：${toApiError(err).message}`),
  });
  // ……（省略：updateMut 与 deleteMut，同款 invalidateQueries，见仓库原文 63-80 行）……