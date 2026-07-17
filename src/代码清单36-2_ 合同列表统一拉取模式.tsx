
type ContractQuery = {
  keyword: string      // 搜索：合同编号/工程名称模糊匹配
  status: 'all' | ContractStatus  // 状态：'all' | 'active' | 'archived'
  page: number
  pageSize: number
}

const [query, setQuery] = useState<ContractQuery>({
  keyword: '', status: 'all', page: 1, pageSize: 20,
})
const [list, setList] = useState<Contract[]>([])
const [total, setTotal] = useState(0)
const [loading, setLoading] = useState(false)

const fetchData = useCallback(async (q: ContractQuery) => {
  setLoading(true)
  try {
    const params: Record<string, string> = {
      page: String(q.page),
      pageSize: String(q.pageSize),
    }
    if (q.keyword.trim()) params.keyword = q.keyword.trim()
    if (q.status !== 'all') params.status = q.status
    const res = await apiClient.get<{ items: Contract[]; total: number }>(
      '/contracts', { params }
    )
    setList(res.data.items)
    setTotal(res.data.total)
  } finally {
    setLoading(false)
  }
}, [])

useEffect(() => { fetchData(query) }, [query, fetchData])