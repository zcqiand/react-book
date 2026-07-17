// ❶ 状态类型
interface TableState {
  statusFilter: 'all' | 'active' | 'inactive' | 'pending';
  searchQuery: string;
  currentPage: number;
  selectedIds: number[];
  batchAction: string | null;
}

// ❷ Action 类型
type TableAction =
  | { type: 'SET_STATUS_FILTER'; filter: TableState['statusFilter'] }
  | { type: 'SET_SEARCH_QUERY'; query: string }
  | { type: 'SET_PAGE'; page: number }
  | { type: 'TOGGLE_SELECT'; id: number }
  | { type: 'SELECT_ALL'; ids: number[] }
  | { type: 'CLEAR_SELECTION' }
  | { type: 'SET_BATCH_ACTION'; action: string }
  | { type: 'CLEAR_BATCH_ACTION' };

// ❸ Reducer 函数（需要你补全）
function tableReducer(state: TableState, action: TableAction): TableState {
  // 请补全每个 case 的实现
}

// ❹ 使用方式
function UserTableRefactored() {
  const [state, dispatch] = useReducer(tableReducer, {
    statusFilter: 'all',
    searchQuery: '',
    currentPage: 1,
    selectedIds: [],
    batchAction: null,
  });

  // 你的任务：补全 reducer 逻辑，然后更新组件使用 dispatch
}