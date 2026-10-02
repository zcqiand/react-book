export interface SampleExtFieldsModalProps {
  open: boolean;
  /** 当前报告类别的 ext 字段定义（来自 InspectionReportName.extFields）。空数组 → 弹窗直接关闭。 */
  extFields: ExtFieldDef[];
  /** 当前样品的 ext 现状（首次进入时填进表单），可能为空对象。 */
  initialExt: Record<string, string> | undefined;
  /** 模板中的占位符 tag → 字段 key 映射（extField.tag ?? extField.key）。补录说明用。 */
  tagByKey?: Record<string, string>;
  /** 提交回调：返回合并后的 ext，调用方负责持久化（如 apiClient.put(/samples/:id, { ext })）。 */
  onSubmit: (mergedExt: Record<string, string>) => void | Promise<void>;
  onCancel: () => void;
  loading?: boolean;
}

// ……（省略：组件签名解构，见仓库原文 29-37 行）……

  const [draft, setDraft] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});

  // 打开时用 initialExt 同步；extFields 列表变化时也重置，避免陈旧 key 残留。
  useEffect(() => {
    if (!open) return;
    const next: Record<string, string> = {};
    for (const f of extFields) next[f.key] = initialExt?.[f.key] ?? "";
    setDraft(next);
    setErrors({});
  }, [open, extFields, initialExt]);

  // ……（省略：title useMemo 与空 extFields 防御分支，见仓库原文 50-78 行）……

  const validate = (): boolean => {
    const next: Record<string, string> = {};
    for (const f of extFields) {
      if (!f.required) continue;
      const v = (draft[f.key] ?? "").trim();
      if (!v) next[f.key] = "必填";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e?: FormEvent) => {
    if (e) e.preventDefault();
    if (!validate()) return;
    const merged: Record<string, string> = { ...(initialExt ?? {}) };
    for (const f of extFields) {
      const v = (draft[f.key] ?? "").trim();
      if (v) merged[f.key] = v;
    }
    await onSubmit(merged);
  };

// ……（省略：弹窗表单 JSX，见仓库原文 102-181 行）……

function renderControl(
  f: ExtFieldDef,
  inputId: string,
  value: string,
  setValue: (v: string) => void,
): ReactElement {
  const t = f.type ?? "text";
  if (t === "select") {
    return (
      <select
        id={inputId}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">请选择</option>
        {(f.options ?? []).map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    );
  }
  // ……（省略 text/number/date 分支，见仓库原文 207 行起，结构同 select：按 type 换控件）……
}