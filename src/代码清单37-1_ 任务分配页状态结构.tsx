
type TaskAssignmentFilter = 'all' | 'mine' | 'submitted';

interface TaskAssignmentState {
  list: AssignmentTask[];
  total: number;
  loading: boolean;
  error: string | null;
  filter: TaskAssignmentFilter;
  keyword: string;
  page: number;
}

function TaskAssignmentPage() {
  const [state, setState] = useState<TaskAssignmentState>({
    list: [], total: 0, loading: false,
    error: null, filter: 'all', keyword: '', page: 1,
  });
  const fetchTasks = useCallback(async () => {
    setState(s => ({ ...s, loading: true, error: null }));
    try {
      const params = buildQueryParams(state.filter, state.keyword, state.page);
      const res = await apiClient.get<PageResp<AssignmentTask>>('/assignments', { params });
      setState(s => ({ ...s, list: res.data.items, total: res.data.total, loading: false }));
    } catch (err) {
      setState(s => ({ ...s, error: extractErrorMessage(err), loading: false }));
    }
  }, [state.filter, state.keyword, state.page]);
  // ...渲染列表 + 筛选器 + 分页
}