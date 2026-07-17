// 双模态：create/edit 标题切换 + 校验报错 + 自动聚焦 + loading 禁用
export function OrgNodeFormModal({ open, mode, nodeId, initialName = "", onSubmit, onCancel, loading = false }: {
  open: boolean; mode: "create" | "edit"; nodeId?: string;
  initialName?: string; onSubmit: (name: string, nodeId?: string) => void;
  onCancel: () => void; loading?: boolean;
}) {
  const [name, setName] = useState(initialName);
  const [error, setError] = useState("");
  useEffect(() => { if (open) { setName(initialName); setError(""); } }, [open, initialName]);
  if (!open) return null;
  const title = mode === "create" ? "新增组织节点" : "编辑组织节点";
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) { setError("请输入节点名称"); return; }
    onSubmit(name.trim(), nodeId);
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-xl w-[400px]">
        <div className="px-6 py-4 border-b"><h3 className="text-lg font-semibold">{title}</h3></div>
        <div className="px-6 py-4">
          <label className="block text-sm mb-1">节点名称</label>
          <input autoFocus value={name}
                 onChange={(e) => { setName(e.target.value); if (error) setError(""); }}
                 className="w-full border rounded px-3 py-2" />
          {error && <p className="text-red-600 text-xs mt-1">{error}</p>}
        </div>
        <div className="px-6 py-3 flex justify-end gap-2 border-t">
          <button type="button" onClick={onCancel} disabled={loading}>取消</button>
          <button type="submit" disabled={loading}>
            {loading ? "保存中..." : "保存"}
          </button>
        </div>
      </form>
    </div>
  );
}