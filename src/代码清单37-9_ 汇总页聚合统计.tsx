
interface SummaryStats {
  pendingTaskCount: number;
  pendingReviewCount: number;
  pendingApprovalCount: number;
  pendingIssueCount: number;
  archivedCount: number;
  passRate: number;
  byCategory: { code: string; count: number; passRate: number }[];
}

function SummaryPage() {
  const [stats, setStats] = useState<SummaryStats | null>(null);
  useEffect(() => {
    apiClient.get<SummaryStats>('/stats').then(res => setStats(res.data));
  }, []);
  return (
    <div className="grid grid-cols-5 gap-4">
      <StatCard label="任务安排" value={stats?.pendingTaskCount} />
      <StatCard label="待审核" value={stats?.pendingReviewCount} />
      <StatCard label="待批准" value={stats?.pendingApprovalCount} />
      <StatCard label="待发放" value={stats?.pendingIssueCount} />
      <StatCard label="已归档" value={stats?.archivedCount} />
      <StatCard label="通过率" value={stats ? `${(stats.passRate * 100).toFixed(1)}%` : '—'} />
    </div>
  );
}