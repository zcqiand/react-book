
interface DataEntryState {
  sample: Sample | null;
  testItems: TestItem[];
  editingId: string | null;
  editingValue: string;
  filter: 'all' | 'mine' | 'submitted';
  loading: boolean;
  error: string | null;
}

function DataEntryPage() {
  const [state, setState] = useState<DataEntryState>({
    sample: null, testItems: [], editingId: null, editingValue: '',
    filter: 'all', loading: false, error: null,
  });
  useEffect(() => { fetchSample(); }, []);
  // ...渲染检测项表格 + 编辑态切换 + 自动评定触发
}