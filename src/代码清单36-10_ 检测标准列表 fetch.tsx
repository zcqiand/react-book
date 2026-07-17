
const fetchData = async () => {
  const res = await apiClient.get<{ items: TestStandard[] }>('/test-standards')
  setList(res.data.items)
}