
function ReportReviewPage() {
  const [list, setList] = useState<Report[]>([]);
  const [submittedList, setSubmittedList] = useState<Report[]>([]);
  const fetchStage = useCallback(async () => {
    const res = await apiClient.get<PageResp<Report>>('/receipts', {
      params: { flowStatus: 'review', page, pageSize },
    });
    setList(res.data.items);
  }, [page]);
  const fetchSubmitted = useCallback(async () => {
    const res = await apiClient.get<PageResp<Report>>('/receipts', {
      params: { flowStatus: 'approval', lastSubmittedBy: currentOperator, pageSize: 100 },
    });
    setSubmittedList(res.data.items);
  }, [currentOperator]);
  return (
    <>
      <ReportTable list={list} onApprove={handleApprove} onReturn={handleReturn} />
      {submittedList.length > 0 && (
        <WithdrawableList
          items={submittedList}
          onWithdraw={handleWithdraw}
          hint="已提交至「报告批准」且未被处理的单据,可由提交人主动撤回"
        />
      )}
    </>
  );
}