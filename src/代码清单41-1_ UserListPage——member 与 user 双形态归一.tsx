// ADR-0029 双形态兼容：嵌套 TenantMemberView（aspnetcore）/扁平 TenantMemberUserView
// （msw/nextjs）统一归一化。状态取生成 TenantMemberStatus（active|invited|suspended|disabled）。
interface MemberUserRow {
  id: string;
  username: string;
  email: string;
  mobile?: string;
  status: TenantMemberStatus;
  roleIds?: string[];
}
function normalizeMemberRow(raw: unknown): MemberUserRow {
  const r = raw as Record<string, unknown>;
  if (r.member && r.user) {
    const member = r.member as { id: string; status?: TenantMemberStatus };
    const user = r.user as {
      id: string;
      username: string;
      email: string;
      mobile?: string;
      status?: TenantMemberStatus;
    };
    const status = (member.status ?? user.status ?? "active") as TenantMemberStatus;
    return {
      id: user.id ?? member.id,
      username: user.username,
      email: user.email,
      mobile: user.mobile,
      status,
      roleIds: (r.roles as string[] | undefined) ?? [],
    };
  }
  return r as unknown as MemberUserRow;
}

// ……（省略：rolesQ 与六个 mutation，见仓库原文 142-204 行）……

  const usersQ = useQuery({
    queryKey: ["tenantMembersListTenantUsers", tenantId, page, pageSize, statusFilter],
    queryFn: async () => {
      const res = await tenantMembersListTenantUsers(tenantId!, {
        page,
        pageSize,
        ...(statusFilter ? { status: statusFilter } : {}),
      });
      return {
        rows: (res.data.items as unknown as unknown[]).map(normalizeMemberRow),
        total: res.data.total,
      };
    },
    enabled: !!tenantId,
  });