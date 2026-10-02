// AppShell — top bar with breadcrumbs + left sidebar + main content.
//
// Sidebar links with `:tenantId` placeholder are dynamically substituted with
// `selectedTenantId` (from SelectionContext). This way clicking "租户成员" while
// tenant = globex goes to `/tenants/globex/members`, not literal `/tenants/:tenantId/members`.
// ……（省略：import 区与面包屑实现，见仓库原文 7-83 行）……

  const { currentTenantId, logout } = useTenant();
  const { selectedTenant } = useSelection();
  const tenantForNav =
    selectedTenant.id ?? currentTenantId ?? "00000000-0000-0000-0000-000000000001";
  const crumbs = useBreadcrumbs(location.pathname, tenantForNav);

  // 顶栏 whoami 徽标（M01 用户管理接线）：失败静默降级（retry:false + 条件渲染，
  // 不阻塞导航）；email 缺省降级 id，title 恒为 id。
  const whoamiQ = useMeWhoami({ query: { retry: false } });
  const whoami = whoamiQ.data?.data;

  // Sidebar links: substitute `:tenantId` placeholder with selectedTenantId.
  const navItems = useMemo(() => [...buildNavItems(tenantForNav)], [tenantForNav]);

  async function onLogout() {
    await logout();
    navigate("/login");
  }