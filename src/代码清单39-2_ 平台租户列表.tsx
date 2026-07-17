import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useTenantStore } from "./tenantStore";
import { TenantFormModal, type TenantFormValues } from "./TenantFormModal";
import { ConfirmModal } from "../../components/ConfirmModal";
import type { TenantConfig } from "../../types/tenant";

export function TenantList() {
  const { list, loading, error, fetchTenants, createTenant, deleteTenant } =
    useTenantStore();
  const navigate = useNavigate();

  const [keyword, setKeyword] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<TenantConfig | null>(null);

  useEffect(() => {
    fetchTenants(keyword.trim() || undefined);
  }, []);

  const handleSubmit = async (values: TenantFormValues) => {
    setSubmitting(true);
    try {
      await createTenant({
        name: values.name,
        theme: values.theme,
        config: values.config,
      });
      setFormOpen(false);
      fetchTenants(keyword.trim() || undefined);
    } finally { setSubmitting(false); }
  };

  return (
    <div data-fn="M01.F01.I01" className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">平台租户管理</h2>
        <button data-fn="M01.F01.I03" onClick={() => setFormOpen(true)}>
          新建租户
        </button>
      </div>
      {/* 搜索框 + 列表 + 行内操作按钮 */}
      <table>
        {list.map((t) => (
          <tr key={t.id}>
            <td>{t.name}</td>
            <td><span style={{ background: t.theme.primary }} /></td>
            <td>
              <button data-fn="M01.F01.I04"
                onClick={() => navigate(`/platform/tenants/${t.id}`)}>
                详情配置
              </button>
              <button data-fn="M01.F01.I05"
                onClick={() => setDeleteTarget(t)}>
                删除
              </button>
            </td>
          </tr>
        ))}
      </table>
      <TenantFormModal open={formOpen} mode="create" onSubmit={handleSubmit}
        onCancel={() => setFormOpen(false)} loading={submitting} />
      <ConfirmModal /* 删除确认 */ />
    </div>
  );
}