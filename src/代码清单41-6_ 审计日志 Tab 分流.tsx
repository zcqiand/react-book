// 4 Tab 分流：全部/登录/操作/安全 —— Tab 切换时主动重拉当前 tab 数据
const TABS: { key: AuditTab; label: string }[] = [
  { key: "all",        label: "全部" },
  { key: "login",      label: "登录日志" },
  { key: "operation",  label: "操作日志" },
  { key: "security",   label: "安全日志" },
];

const [tab, setTab] = useState<AuditTab>("all");
const doFetch = useCallback(
  (t: AuditTab, op: string, ipVal: string, start: string, end: string) => {
    fetchAuditLogs({ page: 1, pageSize: PAGE_SIZE, type: t,
                     operator: op || undefined, ip: ipVal || undefined,
                     startDate: start || undefined, endDate: end || undefined });
  },
  [fetchAuditLogs],
);

// Tab 切换即触发查询（不是依赖其它 state）
useEffect(() => {
  doFetch(tab, operator, ip, startDate, endDate);
}, [tab]);

// Tab 栏 UI：选中态蓝底白字，未选中态 hover 灰底
<div className="flex gap-1 bg-white rounded px-2 py-1.5 w-fit shadow-sm">
  {TABS.map((t) => (
    <button key={t.key} onClick={() => { setTab(t.key); doFetch(t.key, operator, ip, startDate, endDate); }}
            className={`px-4 py-1.5 rounded text-sm transition-colors ${
              tab === t.key ? "bg-blue-600 text-white" : "text-gray-600 hover:bg-gray-100"
            }`}>
      {t.label}
    </button>
  ))}
</div>