// M02.F01 合同管理 — 列表 + Dialog 弹窗（新建/编辑）+ 行内删除
//
// react 仓镜像要点：
//   - orval 具名函数（contracts tag）直连契约端点
//   - toast 用 sonner（与 nextjs 一致）
//   - Dialog/Button/Input/Card 都从 @/components/ui 走（shadcn 风格）
//   - data-fn 用静态字面量字符串（M02.F01.I01/I02/I03），L5 静态解析能吃到

// ……（省略：UI 模式注释块与 import 区，见仓库原文 3-44 行）……

type Mode = { kind: "idle" } | { kind: "create" } | { kind: "edit"; id: string };

type ContractBody = Omit<Contract, "id" | "tenantId" | "createdAt" | "updatedAt">;

const EMPTY_BODY: ContractBody = {
  contractCode: "",
  clientUnit: "",
  projectName: "",
  constructionUnit: "",
  witnessUnit: "",
  witness: "",
  status: "active",
};

export function ContractsList() {
  const [items, setItems] = useState<Contract[]>([]);
  const [total, setTotal] = useState(0);
  const [status, setStatus] = useState("");
  const [keyword, setKeyword] = useState("");
  const [mode, setMode] = useState<Mode>({ kind: "idle" });
  // B6 加载态：首屏即视为加载中（首帧不渲染空表壳；refetch 走 per-widget 加载中）
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState<Contract | null>(null);

  const load = async () => {
    setLoading(true);
    try {
      const res = await contractsListContracts({
        page: 1,
        pageSize: 50,
        status: (status || undefined) as ContractStatus | undefined,
        keyword: keyword || undefined,
      });
      setItems(Array.isArray(res.data?.items) ? res.data.items : []);
      setTotal(typeof res.data?.total === "number" ? res.data.total : 0);
    } finally {
      setLoading(false);
    }
  };

  // B6 加载态：首屏取数触发器上移到门控之前（原 LoadTrigger 渲染在门控后的
  // JSX 里，整页加载态时它不挂载，load 永远不会触发 —— 死锁）。
  const loadTriggered = useRef(false);
  useEffect(() => {
    if (!loadTriggered.current) {
      loadTriggered.current = true;
      void load();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const editing =
    mode.kind === "edit" ? (items.find((c) => c.id === mode.id) ?? null) : null;

  // B6 加载态：首次数据到达前整页 PageLoading，不渲染空表壳
  if (loading && items.length === 0) return <PageLoading />;

  return (
    <>
      {/* ……（省略：Header 与 Filters，见仓库原文 100-108 行）…… */}
      <Dialog
        open={mode.kind === "create"}
        onOpenChange={(open) => {
          if (!open) setMode({ kind: "idle" });
        }}
      >
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>新建合同</DialogTitle>
            <DialogDescription>创建一条合同记录（带 * 字段必填）。</DialogDescription>
          </DialogHeader>
          <ContractFormBody
            onSubmit={async (body) => {
              try {
                await contractsCreateContract(body);
                toast.success("合同已创建");
                setMode({ kind: "idle" });
                await load();
              } catch (err) {
                toast.error((err as Error).message);
              }
            }}
          />
        </DialogContent>
      </Dialog>
      {/* ……（省略：编辑 Dialog、删除 ConfirmModal 与列表表格，见仓库原文 136-262 行）…… */}
    </>
  );
}