import { useEffect, useState, useCallback } from "react";
import { useRoleStore } from "./roleStore";
import { useAppStore } from "../apps/appStore";
import type { MenuPermission } from "./types";

export function MenuPermissions() {
  const { list: roles, error, fetchRoles, updateRole } = useRoleStore();
  const { apps, currentAppMenus, fetchApps, fetchMenus } = useAppStore();
  const [selectedAppId, setSelectedAppId] = useState<string>("");
  const [selectedRoleId, setSelectedRoleId] = useState<string>("");
  const [saving, setSaving] = useState(false);
  const [permMap, setPermMap] = useState<Record<string, Record<string, string[]>>>({});

  useEffect(() => { fetchRoles(); fetchApps(); }, [fetchRoles, fetchApps]);
  useEffect(() => { if (selectedAppId) fetchMenus(selectedAppId); }, [selectedAppId, fetchMenus]);

  const getChildren = useCallback(
    (parentId: string) => currentAppMenus.filter((m) => m.parentId === parentId),
    [currentAppMenus],
  );

  const toggleAction = (roleId: string, menuId: string, action: string) => {
    setPermMap((prev) => {
      const rolePerms = { ...(prev[roleId] ?? {}), [menuId]: [...(prev[roleId]?.[menuId] ?? [])] };
      rolePerms[menuId] = rolePerms[menuId].includes(action)
        ? rolePerms[menuId].filter((a) => a !== action)
        : [...rolePerms[menuId], action];
      return { ...prev, [roleId]: rolePerms };
    });
  };

  const isActionChecked = (roleId: string, menuId: string, action: string) =>
    permMap[roleId]?.[menuId]?.includes(action) ?? false;

  const isMenuAllChecked = (roleId: string, menuId: string) =>
    (permMap[roleId]?.[menuId] ?? []).length === 4;

  const isMenuIndeterminate = (roleId: string, menuId: string) => {
    const actions = permMap[roleId]?.[menuId] ?? [];
    return actions.length > 0 && actions.length < 4;
  };

  const handleSave = async () => {
    if (!selectedRoleId) return;
    setSaving(true);
    try {
      const menuPermissions: MenuPermission[] = [];
      for (const menu of currentAppMenus) {
        const actions = permMap[selectedRoleId]?.[menu.id];
        if (actions && actions.length > 0) {
          menuPermissions.push({ menuId: menu.id, actions: actions as MenuPermission["actions"] });
        }
      }
      await updateRole(selectedRoleId, { menuPermissions });
      await fetchRoles();
    } finally { setSaving(false); }
  };

  return (
    <div data-fn="M03.F01.I07" className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">菜单权限</h2>
        {selectedRoleId && currentAppMenus.length > 0 && (
          <button data-fn="M03.F01.I07" onClick={handleSave} disabled={saving}
                  className="px-4 py-2 bg-blue-600 text-white rounded text-sm disabled:opacity-50">
            {saving ? "保存中..." : "保存修改"}
          </button>
        )}
      </div>
      {error && <div className="text-red-600 text-sm bg-red-50 p-2 rounded">{error}</div>}
      <div className="flex items-center gap-4 bg-white p-4 rounded shadow">
        <div>
          <label className="block text-sm font-medium mb-1">选择应用</label>
          <select value={selectedAppId} onChange={(e) => setSelectedAppId(e.target.value)}
                  className="border rounded px-3 py-1.5 text-sm min-w-[200px]">
            <option value="">请选择应用</option>
            {apps.map((app) => <option key={app.id} value={app.id}>{app.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">选择角色</label>
          <select value={selectedRoleId} onChange={(e) => setSelectedRoleId(e.target.value)}
                  className="border rounded px-3 py-1.5 text-sm min-w-[150px]">
            <option value="">请选择角色</option>
            {roles.map((role) => <option key={role.id} value={role.id}>{role.name}</option>)}
          </select>
        </div>
      </div>
      {selectedAppId && selectedRoleId && currentAppMenus.length > 0 && (
        <div className="bg-white rounded shadow overflow-auto">
          <table className="text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-4 py-2 text-left w-48">菜单</th>
                {roles.filter((r) => r.id === selectedRoleId).map((r) => (
                  <th key={r.id} colSpan={5} className="px-2 py-2 text-center border-l">{r.name}</th>
                ))}
              </tr>
              <tr className="text-xs text-gray-500 bg-gray-100">
                <th className="px-4 py-1 text-left" />
                {["查","建","改","删"].map((l, i) => <th key={i} className="px-2 py-1 text-center w-10">{l}</th>)}
              </tr>
            </thead>
            <tbody>
              {currentAppMenus.filter((m) => m.parentId === null).map((menu) => (
                <tr key={menu.id} className="border-t bg-white hover:bg-gray-50">
                  <td className="px-4 py-2 font-medium">{menu.name}</td>
                  {["view","create","update","delete"].map((action) => (
                    <td key={action} className="px-2 py-2 text-center">
                      <input type="checkbox" checked={isActionChecked(selectedRoleId, menu.id, action)}
                             onChange={() => toggleAction(selectedRoleId, menu.id, action)} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
export default MenuPermissions;