
const [categoryCode, setCategoryCode] = useState<string>('all')

useEffect(() => {
  const params: Record<string, string> = {}
  if (categoryCode !== 'all') params.categoryCode = categoryCode
  apiClient.get<{ items: TestParameter[] }>('/test-parameters', { params })
    .then(res => setList(res.data.items))
}, [categoryCode])