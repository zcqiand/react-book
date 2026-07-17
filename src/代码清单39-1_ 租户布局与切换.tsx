import { useEffect, type ReactNode } from "react";
import { useParams, Outlet } from "react-router";
import { TenantProvider } from "./TenantContext";
import { useTenantStore } from "./tenantStore";
import { applyTheme, clearTheme } from "./theme";
import { Layout } from "../../app/layouts/Layout";

/**
 * 租户布局：从 useParams 取 tenantId → 拉取租户配置 → 应用主题 → 包 TenantProvider → 渲染 Layout。
 */
export function TenantLayout({ children }: TenantLayoutProps = {}) {
  const { tenantId } = useParams<{ tenantId: string }>();
  const { current, loading, error, fetchTenant } = useTenantStore();

  useEffect(() => {
    if (tenantId) {
      fetchTenant(tenantId);
    }
    return () => {
      // 离开租户时清除主题
      clearTheme();
    };
  }, [tenantId, fetchTenant]);

  useEffect(() => {
    if (current) {
      applyTheme(current.theme);
    }
  }, [current]);

  if (loading && !current) {
    return <div className="min-h-screen flex items-center justify-center">
      <p className="text-gray-500">加载租户配置...</p>
    </div>;
  }
  if (error && !current) { /* 错误态 */ }
  if (!current) return null;

  return (
    <TenantProvider data-fn="M01.F01.I08" tenant={current}>
      <Layout tenant={current}>{children ?? <Outlet />}</Layout>
    </TenantProvider>
  );
}