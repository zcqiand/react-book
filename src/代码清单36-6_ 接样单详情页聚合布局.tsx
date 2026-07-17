
const { id } = useParams<{ id: string }>()
const [receipt, setReceipt] = useState<SampleReceipt | null>(null)

useEffect(() => {
  if (!id) return
  apiClient.get<SampleReceipt>(`/receipts/${id}`).then(res => setReceipt(res.data))
}, [id])

if (!receipt) return <div>加载中...</div>

return (
  <div className="space-y-6 p-6">
    {/* 区块 1：基本信息卡片 */}
    <section className="bg-white rounded shadow p-4">
      <h2 className="text-lg font-semibold mb-3">基本信息</h2>
      <dl className="grid grid-cols-2 gap-3 text-sm">
        <div><dt className="text-gray-500">接样单编号</dt><dd>{receipt.receiptCode}</dd></div>
        <div><dt className="text-gray-500">报告类别</dt><dd>{receipt.categoryCode}</dd></div>
        <div><dt className="text-gray-500">当前阶段</dt><dd>{receipt.flowStatus}</dd></div>
        <div><dt className="text-gray-500">最近提交人</dt><dd>{receipt.lastSubmittedBy ?? '-'}</dd></div>
      </dl>
    </section>

    {/* 区块 2：流程历史时间线 */}
    <section className="bg-white rounded shadow p-4">
      <h2 className="text-lg font-semibold mb-3">流程历史</h2>
      <ol className="space-y-2 text-sm">
        {receipt.flowHistory.map((h, i) => (
          <li key={i} className="flex gap-3">
            <time className="text-gray-500 w-40">{h.at}</time>
            <span>{h.operator} {h.action} → {h.toStage}</span>
          </li>
        ))}
      </ol>
    </section>
  </div>
)