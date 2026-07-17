
// FormModal 由 useState 控制 open；mode 区分新建/编辑
const [formOpen, setFormOpen] = useState(false)
const [formMode, setFormMode] = useState<'create' | 'edit'>('create')
const [editing, setEditing] = useState<Contract | null>(null)

// 点「新建」按钮
const handleNew = () => {
  setEditing(null)             // 新建时没有初始值
  setFormMode('create')
  setFormOpen(true)
}

// 点表格里的「编辑」按钮
const handleEdit = (c: Contract) => {
  setEditing(c)                // 编辑时填入初始值
  setFormMode('edit')
  setFormOpen(true)
}

// 提交成功后：关闭弹窗 + 重新拉取列表
const handleSubmit = async (values: ContractFormValues) => {
  if (formMode === 'create') {
    await apiClient.post('/contracts', values)
  } else {
    await apiClient.put(`/contracts/${editing!.id}`, values)
  }
  setFormOpen(false)
  fetchData(query)             // 用最新 query 重新拉取
}