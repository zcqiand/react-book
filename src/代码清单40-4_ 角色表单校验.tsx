import { useEffect, useState, type FormEvent } from "react";
import type { RoleCreateInput, MenuPermission } from "./types";
import { ALL_PERMISSIONS } from "./types";
import { useAppStore } from "../apps/appStore";

export interface RoleFormValues {
  name: string;
  permissions: string[];
  menuPermissions: MenuPermission[];
}

export function RoleFormModal({ open, mode, initialValues, onSubmit, onCancel, loading = false }: {
  open: boolean;
  mode: "create" | "edit";
  initialValues?: Partial<RoleCreateInput & { id: string; menuPermissions: MenuPermission[] }>;
  onSubmit: (values: RoleFormValues) => void;
  onCancel: () => void;
  loading?: boolean;
}) {
  const [name, setName] = useState("");
  const [permissions, setPermissions] = useState<string[]>([]);
  const [menuAppId, setMenuAppId] = useState<string>("");
  const [checkedMenus, setCheckedMenus] = useState<Set<string>>(new Set());
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { apps, currentAppMenus, fetchApps, fetchMenus } = useAppStore();

  useEffect(() => {
    if (open) {
      setName(initialValues?.name ?? "");
      setPermissions(initialValues?.permissions ?? []);
      setMenuAppId("");
      setCheckedMenus(new Set());
      setErrors({});
      fetchApps();
    }
  }, [open, initialValues]);

  useEffect(() => { if (menuAppId) fetchMenus(menuAppId); }, [menuAppId, fetchMenus]);

  if (!open) return null;

  const validate = (): boolean => {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = "请输入角色名称";
    if (permissions.length === 0) next.permissions = "请至少选择一个权限";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const menuPermissions: MenuPermission[] = [];
    for (const menuId of checkedMenus) {
      menuPermissions.push({ menuId, actions: ["view", "create", "update", "delete"] });
    }
    onSubmit({ name: name.trim(), permissions, menuPermissions });
  };

  const togglePermission = (p: string) => {
    setPermissions((prev) => prev.includes(p) ? prev.filter((x) => p !== x) : [...prev, p]);
  };

  return (
    <div data-fn="M03.F01.I03" className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-xl w-[640px] max-w-[95vw]">
        <div className="px-6 py-4 border-b"><h3 className="text-lg font-semibold">{mode === "create" ? "新建角色" : "编辑角色"}</h3></div>
        <div className="px-6 py-4 space-y-4">
          <div>
            <label className="block text-sm mb-1 font-medium">角色名称</label>
            <input value={name} onChange={(e) => setName(e.target.value)}
                   className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            {errors.name && <p className="text-red-600 text-xs mt-1">{errors.name}</p>}
          </div>
          <div>
            <label className="block text-sm mb-2 font-medium">资源权限</label>
            <div className="grid grid-cols-2 gap-2">
              {ALL_PERMISSIONS.map((p) => (
                <label key={p} className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={permissions.includes(p)}
                         onChange={() => togglePermission(p)} className="rounded" />
                  <span className="font-mono text-xs text-gray-700">{p}</span>
                </label>
              ))}
            </div>
            {errors.permissions && <p className="text-red-600 text-xs mt-1">{errors.permissions}</p>}
          </div>
          <div>
            <label className="block text-sm mb-2 font-medium">菜单权限</label>
            {apps.length === 0 ? (
              <p className="text-xs text-gray-400">暂无可用应用</p>
            ) : (
              <select value={menuAppId} onChange={(e) => setMenuAppId(e.target.value)}
                      className="border rounded px-3 py-1.5 text-sm w-full mb-2">
                <option value="">选择应用以配置菜单权限</option>
                {apps.map((app) => <option key={app.id} value={app.id}>{app.name}</option>)}
              </select>
            )}
            {menuAppId && checkedMenus.size > 0 && <p className="text-xs text-green-600 mt-1">已选 {checkedMenus.size} 个菜单</p>}
          </div>
        </div>
        <div className="px-6 py-3 flex justify-end gap-2 border-t">
          <button data-fn="M03.F01.I06" type="button" onClick={onCancel} disabled={loading}
                  className="px-4 py-2 text-sm rounded border">取消</button>
          <button data-fn="M03.F01.I06" type="submit" disabled={loading}
                  className="px-4 py-2 text-sm rounded text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50">
            {loading ? "保存中..." : "保存"}
          </button>
        </div>
      </form>
    </div>
  );
}
export default RoleFormModal;