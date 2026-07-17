// 关键字 + 角色 + 分页 三合一查询对象构建与触发
const PAGE_SIZE = 10;
const [page, setPage] = useState(1);
const [keyword, setKeyword] = useState("");
const [role, setRole] = useState<UserRole | "">("");

// 单一构造点：所有触发刷新的地方都走 buildQuery，避免字段拼写漂移
const buildQuery = (p: number): UserQuery => ({
  page: p,
  pageSize: PAGE_SIZE,
  keyword: keyword || undefined,   // 空字符串转 undefined，后端按「无此条件」处理
  role: role || undefined,
});

const handleSearch = () => {
  setPage(1);                       // 新查询从第一页开始
  fetchUsers(buildQuery(1));
};

const handleRoleChange = (value: UserRole | "") => {
  setRole(value);
  setPage(1);
  fetchUsers({ page: 1, pageSize: PAGE_SIZE, keyword: keyword || undefined, role: value || undefined });
};

const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
// 表格外部分页器（disabled 防止越界）
<div className="flex items-center justify-between text-sm">
  <span>共 {total} 条</span>
  <div>
    <button disabled={page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>上一页</button>
    <span>{page} / {totalPages}</span>
    <button disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>下一页</button>
  </div>
</div>