// M03.F01 接样管理 — 流程线第一环节（flowStatus='receiving'）
//
// react 仓镜像要点：
//   - orval 具名函数（receipts tag）直连契约端点
//   - toast 用 sonner（与 nextjs 一致）
//   - Dialog/Button/Input/Card 都从 @/components/ui 走（shadcn 风格）
//   - data-fn 用静态字面量字符串（M03.F01.I01/I02/I03/I04），L5 静态解析能吃到
//   - submit 流程走阶段 act 端点 POST /api/receipts/receiving/act（M03 全 act 模式：
//     本页是 receiving 阶段队列，提交 = receiving → task_assignment 前进）

type Mode = { kind: "idle" } | { kind: "create" } | { kind: "edit"; id: string };
type FlowFilter = "" | "receiving" | "submitted";

export function ReceiptsList() {
  const [items, setItems] = useState<SampleReceipt[]>([]);
  const [total, setTotal] = useState(0);
  const [flowFilter, setFlowFilter] = useState<FlowFilter>("");
  const [keyword, setKeyword] = useState("");
  const [mode, setMode] = useState<Mode>({ kind: "idle" });
  // B6 加载态：首屏即视为加载中（首帧不渲染空表壳；refetch 走 per-widget 加载中）
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState<SampleReceipt | null>(null);
  const [submitting, setSubmitting] = useState<string | null>(null);
  const mounted = useRef(false);

  const load = async () => {
    setLoading(true);
    try {
      // 三态过滤：接样中 → flowStatus=receiving；已提交 → flowStatus=task_assignment
      const flowStatus =
        flowFilter === "receiving"
          ? ("receiving" as const)
          : flowFilter === "submitted"
            ? ("task_assignment" as const)
            : undefined;
      const res = await receiptsListReceipts({
        page: 1,
        pageSize: 50,
        flowStatus,
        keyword: keyword || undefined,
      });
      setItems(Array.isArray(res.data?.items) ? res.data.items : []);
      setTotal(typeof res.data?.total === "number" ? res.data.total : 0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      void load();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ……（省略：editing 常量，见仓库原文 112-113 行）……

  const handleSubmitReceipt = async (id: string) => {
    setSubmitting(id);
    try {
      const res = await receiptsActFlowReceiving({
        ids: [id],
        action: "submit",
        operator: "current-user",
      });
      const r = res.data?.[0];
      if (r?.ok) {
        toast.success("接样单已提交到任务安排");
        await load();
      } else {
        toast.error(r?.message ?? "提交失败");
      }
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setSubmitting(null);
    }
  };

  // ……（省略：PageLoading 门控、弹窗与列表 JSX，见仓库原文 137 行起）……
}