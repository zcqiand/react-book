// 创建走契约 CreateSysUserRequest {username, password, email?, mobile?}——status
// 不在 create body（成员初始态由后端定），状态变更走 changeTenantUserStatus。
// 角色不在 create body（契约无 roleIds）——勾选项在创建成功后二步走 assignRoles。
const CREATE_FIELDS: FieldDef[] = [
  { name: "username", label: "用户名", required: true, placeholder: "alice" },
  { name: "password", label: "初始密码", required: true, placeholder: "至少 8 位" },
  { name: "email", label: "邮箱", required: true, placeholder: "alice@acme.io" },
];
const CREATE_ROLE_FIELD: FieldDef = { name: "roleIds", label: "角色（多选）" };

// ……（省略：组件声明与查询、其余五个 mutation，见仓库原文 113-195 行）……

  const roleAssignMut = useMutation({
    mutationFn: ({ userId, roleIds }: { userId: string; roleIds: string[] }) =>
      tenantMembersAssignTenantMemberRoles(tenantId!, userId, { roleIds }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["tenantMembersListTenantUsers", tenantId] });
      toast.success("角色已分配");
    },
    onError: (err) => toast.error(`角色分配失败：${toApiError(err).message}`),
  });

// ……（省略：创建弹窗的角色多选 checkbox 渲染，见仓库原文 382-427 行）……

        onSubmit={async (values) => {
          const roleIds = Array.isArray(values.roleIds) ? (values.roleIds as string[]) : [];
          const res = await createMut.mutateAsync({
            username: String(values.username ?? "").trim(),
            password: String(values.password ?? ""),
            email: (values.email as string) || undefined,
          });
          if (roleIds.length > 0) {
            await roleAssignMut.mutateAsync({ userId: res.data.id, roleIds });
          }
          setCreateOpen(false);
        }}