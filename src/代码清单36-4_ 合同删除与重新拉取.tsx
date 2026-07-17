
const [deleteTarget, setDeleteTarget] = useState<Contract | null>(null)

const handleDelete = async () => {
  if (!deleteTarget) return
  await apiClient.delete(`/contracts/${deleteTarget.id}`)
  setDeleteTarget(null)
  fetchData(query)             // 删除后重新拉取，保证分页 total 正确
}