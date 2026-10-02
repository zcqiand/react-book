// M03.F02 任务分配 — 流程线第二环节（flowStatus='task_assignment'）。
//
// react 仓镜像要点：
//   - 列表按 flowStatus='task_assignment' 过滤（按 REF 语义）
//   - 任务安排走契约专用端点 PUT /api/receipts/{id}/task（receiptsAssignTask）
//   - data-fn 静态字面量字符串（M03.F02.I01/I02），L5 静态解析能吃到

// ……（省略：import 区，见仓库原文 16-37 行）……

  const load = async () => {
    setLoading(true);
    try {
      const res = await receiptsListReceipts({
        page: 1,
        pageSize: 50,
        flowStatus: "task_assignment",
        keyword: keyword || undefined,
      });
      setItems(Array.isArray(res.data?.items) ? res.data.items : []);
      setTotal(typeof res.data?.total === "number" ? res.data.total : 0);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!assignTarget) return;
    setSaving(true);
    try {
      await receiptsAssignTask(assignTarget.id, {
        assigneeName: assigneeName.trim(),
        assigneeId: assigneeName.trim() ? `u-${assigneeName.trim()}` : undefined,
        plannedTestDate,
      });
      toast.success("任务已安排");
      setAssignTarget(null);
      await load();
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setSaving(false);
    }
  };

// ……（省略：B6 加载门控、筛选条、队列表格与任务安排弹窗（标题
// 「任务安排 — {委托书编号}」，按钮「安排」「保存」），
// 见仓库原文 100-231 行）……