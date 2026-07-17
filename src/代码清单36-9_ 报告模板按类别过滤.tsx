
const [categoryCode, setCategoryCode] = useState<string>('all')
const [list, setList] = useState<ReportTemplate[]>([])

useEffect(() => {
  const params = categoryCode !== 'all' ? { categoryCode } : {}
  apiClient.get<{ items: ReportTemplate[] }>('/report-templates', { params })
    .then(res => setList(res.data.items))
}, [categoryCode])