
function ReportArchivePage() {
  const [list, setList] = useState<Report[]>([]);
  const handleArchive = async (ids: string[]) => {
    const res = await apiClient.post<{ results: FlowActionResult[] }>('/receipts/flow', {
      action: 'submit', ids, operator: currentOperator,
    });
    if (res.data.results.every(r => r.ok)) {
      setNotice(`已归档 ${ids.length} 份报告,进入档案库`);
    }
    await refresh();
  };
  return (
    <FlowStagePageTemplate
      title="报告归档"
      stage="archived"
      list={list}
      submitLabel="归档"
      onSubmit={handleArchive}
      onReturn={handleReturn}
      canSubmit={true}
    />
  );
}