
const [stage, setStage] = useState<'draft' | 'in_progress' | 'archived'>('draft')

// 三态映射到不同的 flowStatus 集合
const stageToFlowStatuses: Record<typeof stage, FlowStage[]> = {
  draft: ['receiving'],                              // 未提交
  in_progress: ['task_assignment', 'data_entry', 'review', 'approval', 'issuance'],  // 进行中
  archived: ['archived'],                            // 已归档
}

useEffect(() => {
  const statuses = stageToFlowStatuses[stage]
  // 调接口时把这些状态作为 filter 传给后端
  fetchReceipts({ ...query, flowStatuses: statuses })
}, [stage])