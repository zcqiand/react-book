// 字段：name/code/desc/sort/enabled —— 编码 edit 模式锁定，避免历史数据被改乱
function FormModal({ open, mode, initial, onSubmit, onCancel, loading }: {
  open: boolean; mode: "create" | "edit"; initial?: Position;
  onSubmit: (v: Position) => Promise<void>; onCancel: () => void; loading: boolean;
}) {
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [desc, setDesc] = useState("");
  const [sort, setSort] = useState(99);
  const [enabled, setEnabled] = useState(true);
  useEffect(() => {
    if (open) {
      setName(initial?.name ?? "");
      setCode(initial?.code ?? "");
      setDesc(initial?.description ?? "");
      setSort(initial?.sort ?? 99);     // 默认排序 99，新岗位排到末尾
      setEnabled(initial?.enabled ?? true);
    }
  }, [open, initial]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-[440px] p-6">
        <h3 className="text-lg font-bold mb-4">{mode === "create" ? "新建岗位" : "编辑岗位"}</h3>
        <div className="space-y-3">
          <div><label>岗位名称 *</label>
            <input value={name} onChange={(e) => setName(e.target.value)} className="w-full border rounded px-3 py-2" /></div>
          <div><label>岗位编码 *</label>
            <input value={code} onChange={(e) => setCode(e.target.value)}
                   disabled={mode === "edit"}  // 编码一旦创建不可改，避免历史引用断链
                   className="w-full border rounded px-3 py-2" /></div>
          <div><label>描述</label>
            <textarea value={desc} onChange={(e) => setDesc(e.target.value)} rows={2} className="w-full border rounded px-3 py-2" /></div>
          <div><label>排序号</label>
            <input type="number" value={sort} onChange={(e) => setSort(Number(e.target.value))} className="w-full border rounded px-3 py-2" /></div>
          <div className="flex items-center gap-2">
            <input type="checkbox" checked={enabled} onChange={(e) => setEnabled(e.target.checked)} />
            <label>启用</label>
          </div>
        </div>
        <div className="flex justify-end gap-2 mt-4">
          <button onClick={onCancel} disabled={loading}>取消</button>
          <button onClick={() => onSubmit({ id: initial?.id ?? "", name, code, description: desc, sort, enabled, createdAt: initial?.createdAt ?? "", updatedAt: "" })}
                  disabled={loading}>
            {loading ? "保存中..." : "保存"}
          </button>
        </div>
      </div>
    </div>
  );
}