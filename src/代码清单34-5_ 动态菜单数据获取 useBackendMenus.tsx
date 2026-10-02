export function useBackendMenus(): {
  data: MenuNode[] | null;
  loading: boolean;
} {
  const [data, setData] = useState<MenuNode[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<Error | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    authGetMenus()
      .then((resp) => {
        if (cancelled) return;
        setData(resp.data.map(adaptContractMenu));
        setLoading(false);
      })
      .catch((cause: unknown) => {
        if (cancelled) return;
        setErr(cause instanceof Error ? cause : new Error(String(cause)));
        setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // 失败时 render 阶段抛错 — ErrorBoundary 兜（不静默回退静态树）
  if (err) throw err;
  return { data, loading };
}

function adaptContractMenu(node: ContractMenuNode, index: number): MenuNode {
  const children = node.children ?? [];
  return {
    id: node.id,
    appId: SAAS_APP_CODE,
    code: node.id,
    name: node.label,
    path: node.path,
    icon: node.icon,
    // 契约无 type 字段：有子节点即 group，否则 page
    type: children.length > 0 ? "group" : "page",
    sortOrder: index + 1,
    children: children.map(adaptContractMenu),
  };
}