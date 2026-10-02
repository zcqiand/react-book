export function AppShell() {
  const { state, logout } = useAuth();
  const { checking } = useRequireAuth();
  const navigate = useNavigate();
  const { data: backendMenus, loading: menusLoading } = useBackendMenus();
  const displayName =
    state.kind === "authenticated" || state.kind === "awaiting_tenant"
      ? state.value.user.displayName || state.value.user.username
      : "";

  if (checking) return null; // guard effect 已触发跳转，渲染空避免闪烁

  return (
    <div className="min-h-screen flex bg-slate-50">
      {menusLoading ? (
        <aside
          className="w-64 shrink-0 border-r bg-white flex items-center justify-center"
          data-testid="appshell-menu-loading"
        >
          <span className="text-xs text-slate-500">菜单加载中…</span>
        </aside>
      ) : (
        <SidebarNav
          menus={backendMenus ?? []}
          appCode={APP_CODE}
          appName={APP_NAME}
          footerExtras={<BackendSwitcher />}
        />
      )}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-14 bg-white border-b flex items-center px-6 gap-4">
          <h1 className="text-base font-semibold" data-testid="appshell-app-name">
            {APP_NAME}
          </h1>
          <div className="ml-auto flex items-center gap-3 text-xs text-slate-500">
            {displayName && (
              <span className="font-mono" data-testid="appshell-user-name">
                {displayName}
              </span>
            )}
            {state.kind === "authenticated" ? <TenantSwitcher /> : null}
            {state.kind === "authenticated" ? (
              <Button
                variant="outline"
                size="sm"
                data-fn="M01.F05.I04"
                data-testid="logout-button"
                onClick={() => {
                  void logout();
                  void navigate("/login");
                }}
              >
                <LogOut className="h-4 w-4 mr-1" />
                登出
              </Button>
            ) : null}
          </div>
        </header>
        <section className="flex-1 overflow-auto p-6">
          <Outlet />
        </section>
      </main>
    </div>
  );
}