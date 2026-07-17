
function ReportApprovePage() {
  const [list, setList] = useState<Report[]>([]);
  const [processing, setProcessing] = useState(false);
  const handleApprove = async (ids: string[]) => {
    setProcessing(true);
    try {
      const res = await apiClient.post<{ results: FlowActionResult[] }>('/receipts/flow', {
        action: 'submit', ids, operator: currentOperator,
      });
      const failed = res.data.results.filter(r => !r.ok);
      if (failed.length > 0) setError(failed.map(f => f.message).join(';'));
      await refresh();
    } finally {
      setProcessing(false);
    }
  };
  const handleReturn = async (ids: string[], reason: string) => {
    await apiClient.post('/receipts/flow', {
      action: 'return', ids, operator: currentOperator, reason,
    });
    await refresh();
  };
  return (
    <FlowStagePageTemplate
      title="报告批准"
      stage="approval"
      list={list}
      submitLabel="批准"
      onSubmit={handleApprove}
      onReturn={handleReturn}
      extraColumns={[{ header: '类别', render: r => categoryName(r.categoryCode) }]}
    />
  );
}