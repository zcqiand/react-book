import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { useTenantStore } from "../features/tenant/tenantStore";

const FEATURE_OPTIONS = ["sso", "audit", "rbac"];

export default function TenantDetail() {
  const { tenantId } = useParams<{ tenantId: string }>();
  const navigate = useNavigate();
  const { current, loading, error, fetchTenant, updateTenant, clearError } =
    useTenantStore();

  const [name, setName] = useState("");
  const [logoText, setLogoText] = useState("");
  const [primary, setPrimary] = useState("#2563eb");
  const [sidebar, setSidebar] = useState("#1e293b");
  const [features, setFeatures] = useState<string[]>([]);
  const [maxUsers, setMaxUsers] = useState(100);
  const [submitting, setSubmitting] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (tenantId) fetchTenant(tenantId);
    return () => { clearError(); };
  }, [tenantId]);

  useEffect(() => {
    if (current && current.id === tenantId) {
      setName(current.name);
      setLogoText(current.theme.logoText);
      setPrimary(current.theme.primary);
      setSidebar(current.theme.sidebar);
      setFeatures(current.features ?? current.config?.features ?? []);
      setMaxUsers(current.config?.maxUsers ?? 100);
    }
  }, [current]);

  const handleSave = async () => {
    if (!tenantId) return;
    setSubmitting(true);
    setSaved(false);
    try {
      await updateTenant(tenantId, {
        name,
        theme: { primary, sidebar, logoText },
        config: { features, maxUsers },
      });
      setSaved(true);
    } finally { setSubmitting(false); }
  };

  /* 基本信息 / 主题配置 / 功能与套餐 三段式 + 保存按钮 */
}