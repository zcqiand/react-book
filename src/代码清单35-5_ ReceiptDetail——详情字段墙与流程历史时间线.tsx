export function ReceiptDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [receipt, setReceipt] = useState<SampleReceipt | null>(null);
  // B6 加载态：首屏即视为加载中（详情未到前不渲染 null/壳）
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    if (!id) {
      // B6 修复 R1：loading 初值 true，id 缺失早退也必须落定，否则整页永久 PageLoading
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    (async () => {
      try {
        const res = await receiptsGetReceipt(id);
        setReceipt(res.data ?? null);
      } catch (e) {
        setError(e instanceof Error ? e.message : "加载失败");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) return <PageLoading />;
  if (error) return <div className="p-8 text-red-600">{error}</div>;
  if (!receipt) return null;

  const history = [...(receipt.flowHistory ?? [])].sort((a, b) =>
    b.at.localeCompare(a.at),
  );

  // ……（省略：详情字段墙 Card JSX，见仓库原文 61-181 行）……

      {/* @entry M03.F09.I02 流程历史时间线（按 at 倒序） */}
      <Card data-fn="M03.F09.I02">
        <CardHeader>
          <CardTitle className="text-base">流程历史</CardTitle>
        </CardHeader>
        <CardContent>
          {history.length === 0 ? (
            <div className="py-4 text-center text-sm text-slate-400">
              （暂无流程操作记录）
            </div>
          ) : (
            <ol className="space-y-2">
              {history.map((h, i) => {
                const actionLabel =
                  h.action === "submit"
                    ? "提交"
                    : h.action === "return"
                      ? "退回"
                      : "撤回";
                return (
                  <li
                    key={i}
                    className="flex items-center gap-3 border-l-2 border-slate-200 pl-3"
                  >
                    <span className="text-xs text-slate-400">{h.at}</span>
                    <span className="font-medium">{actionLabel}</span>
                    <span className="text-sm text-slate-600">
                      {FLOW_STAGE_LABELS[h.from]} → {FLOW_STAGE_LABELS[h.to]}
                    </span>
                    <span className="text-xs text-slate-500">操作人：{h.operator}</span>
                    {h.reason && (
                      <span className="text-xs text-slate-500">备注：{h.reason}</span>
                    )}
                  </li>
                );
              })}
            </ol>
          )}
        </CardContent>
      </Card>

  // ……（省略：ReportPreviewModal 与收尾，见仓库原文 224-231 行）……