import { useEffect, useState, type FormEvent } from "react";
import type { TenantCreateInput, ThemeConfig } from "../../types/tenant";

export interface TenantFormValues {
  name: string;
  theme: ThemeConfig;
  config?: { features?: string[]; maxUsers?: number };
}

const FEATURE_OPTIONS = ["sso", "audit", "rbac"];

export function TenantFormModal({ open, mode, initialValues, onSubmit, onCancel, loading = false }: TenantFormModalProps) {
  const [name, setName] = useState("");
  const [primary, setPrimary] = useState("#2563eb");
  const [sidebar, setSidebar] = useState("#1e293b");
  const [logoText, setLogoText] = useState("");
  const [features, setFeatures] = useState<string[]>([]);
  const [maxUsers, setMaxUsers] = useState(100);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (open) {
      setName(initialValues?.name ?? "");
      setPrimary(initialValues?.theme?.primary ?? "#2563eb");
      setLogoText(initialValues?.theme?.logoText ?? "");
      setFeatures(initialValues?.config?.features ?? []);
      setMaxUsers(initialValues?.config?.maxUsers ?? 100);
      setErrors({});
    }
  }, [open, initialValues]);

  if (!open) return null;
  const title = mode === "create" ? "新建租户" : "编辑租户";

  const validate = (): boolean => {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = "请输入租户名称";
    if (!logoText.trim()) next.logoText = "请输入 Logo 文本";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      name: name.trim(),
      theme: { primary: primary.trim(), sidebar: sidebar.trim(), logoText: logoText.trim() },
      config: { features, maxUsers },
    });
  };

  /* FEATURE_OPTIONS checkbox toggle + 颜色选择器 + 数字输入 + 提交/取消按钮 */
}