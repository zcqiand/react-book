
const [list, setList] = useState<ReportCategory[]>([])
const [formOpen, setFormOpen] = useState(false)
const [formMode, setFormMode] = useState<'create' | 'edit'>('create')
const [editing, setEditing] = useState<ReportCategory | null>(null)

const fetchData = async () => {
  const res = await apiClient.get<{ items: ReportCategory[] }>('/report-categories')
  setList(res.data.items)
}

useEffect(() => { fetchData() }, [])