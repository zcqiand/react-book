export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route element={<AppShell />}>
          <Route index element={<DashboardPage />} />
          <Route path="dashboard" element={<DashboardPage />} />
          {/* 基础数据（Batch 1：models/specifications/grades/brands） */}
          <Route
            path="models"
            element={
              <RouteSuspense>
                <ModelsPage />
              </RouteSuspense>
            }
          />
          {/* ……其余 20 余条业务子路由同构，均以 lazy + RouteSuspense 挂在 AppShell 之下 */}
        </Route>
        <Route path="*" element={<BadPathRedirect />} />
      </Routes>
    </BrowserRouter>
  );
}