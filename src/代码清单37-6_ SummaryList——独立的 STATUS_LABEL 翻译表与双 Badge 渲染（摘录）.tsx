const STATUS_LABEL: Record<string, string> = {
  receiving: "接样",
  task_assignment: "任务分配",
  data_entry: "数据录入",
  review: "审核",
  approval: "批准",
  issuance: "发放",
  archived: "归档",
  completed: "已完成",
};

  useEffect(() => {
    setLoading(true);
    setError(null);
    const categoryParam =
      categoryCode && categoryCode !== "ALL" ? categoryCode : undefined;
    Promise.all([
      summaryGetReportSummary({ categoryCode: categoryParam })
        .then((res) => setData(res.data ?? null))
        .catch((e: unknown) => {
          setError(e instanceof Error ? e.message : "汇总加载失败");
        }),
      summaryGetDashboardStats()
        .then((res) => setStats(res.data ?? null))
        .catch(() => undefined),
    ]).finally(() => setLoading(false));
  }, [categoryCode]);

// ……（省略：B6 聚合门控、报告类别 Select 与空态，见仓库原文 84-123 行）……

                      <TableCell key={c.key}>
                        {c.key === "flowStatus" ? (
                          <Badge variant="outline">
                            {STATUS_LABEL[String(row[c.key] ?? "")] ??
                              (String(row[c.key] ?? "") || "-")}
                          </Badge>
                        ) : c.key === "result" ? (
                          row[c.key] === "qualified" ? (
                            <Badge>合格</Badge>
                          ) : row[c.key] === "unqualified" ? (
                            <Badge variant="destructive">不合格</Badge>
                          ) : (
                            "-"
                          )
                        ) : (
                          String(row[c.key] ?? "-")
                        )}
                      </TableCell>