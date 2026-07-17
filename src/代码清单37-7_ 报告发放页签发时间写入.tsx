
function ReportIssuePage() {
  const [list, setList] = useState<Report[]>([]);
  const handleIssue = async (ids: string[]) => {
    const res = await apiClient.post<{ results: FlowActionResult[] }>('/receipts/flow', {
      action: 'submit', ids, operator: currentOperator,
    });
    const failed = res.data.results.filter(r => !r.ok);
    if (failed.length === 0) {
      setNotice(`已发放 ${ids.length} 份报告,签发时间已记录`);
    }
    await refresh();
  };
  const handleReturn = async (ids: string[], reason: string) => {
    await apiClient.post('/receipts/flow', {
      action: 'return', ids, operator: currentOperator, reason,
    });
    await refresh();
  };
  return (
    <FlowStagePageTemplate
      title="报告发放"
      stage="issuance"
      list={list}
      submitLabel="发放"
      onSubmit={handleIssue}
      onReturn={handleReturn}
      extraColumns={[
        { header: '类别', render: r => categoryName(r.categoryCode) },
        { header: '签发时间', render: r => r.issuedAt ? formatDate(r.issuedAt) : '—' },
      ]}
    />
  );
}