// ParameterStandardLinkDialog — M06.F03.I02（参数↔标准关联）。
//
// parameters 列表行内「关联标准」按钮的弹窗：列出全部检测标准（含状态），
// toggle 该参数的关联（orval inspection-dictionary tag：
// linkStandardParameter / unlinkStandardParameter，DELETE 走 body）。
// 已关联集合从 GET links/standard-parameter 全量拉回后按
// inspectionParameterCode 过滤（契约 GET 只有 standardCode 过滤，客户端补）。

// ……（省略：import 区，见仓库原文 9-34 行）……

  const [standards, setStandards] = useState<InspectionStandard[]>([]);
  const [linked, setLinked] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(false);
  const [busyCode, setBusyCode] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    try {
      // 标准全量（无分页上限的 keyword 空查询）+ 关联全量（客户端过滤）
      const [stdResp, linkResp] = await Promise.all([
        inspectionDictionaryListStandards({ page: 1, pageSize: 500 }),
        inspectionDictionaryListStandardParameterLinks({}),
      ]);
      const linkList = linkResp.data?.items ?? [];
      setStandards(stdResp.data?.items ?? []);
      setLinked(
        new Set(
          linkList
            .filter((l) => l.inspectionParameterCode === parameterCode)
            .map((l) => l.inspectionStandardCode),
        ),
      );
    } catch (err) {
      toast.error(`加载关联失败：${(err as Error).message}`);
    } finally {
      setLoading(false);
    }
  };

// ……（省略：open 变化触发 load 的 useEffect，见仓库原文 89-92 行）……

  const toggle = async (stdCode: string) => {
    setBusyCode(stdCode);
    try {
      if (linked.has(stdCode)) {
        await inspectionDictionaryUnlinkStandardParameter({
          inspectionStandardCode: stdCode,
          inspectionParameterCode: parameterCode,
        });
        setLinked((prev) => {
          const next = new Set(prev);
          next.delete(stdCode);
          return next;
        });
        toast.success(`已解除关联 ${stdCode}`);
      } else {
        await inspectionDictionaryLinkStandardParameter({
          inspectionStandardCode: stdCode,
          inspectionParameterCode: parameterCode,
        });
        setLinked((prev) => new Set(prev).add(stdCode));
        toast.success(`已关联 ${stdCode}`);
      }
      onChanged();
    } catch (err) {
      toast.error(`关联操作失败：${(err as Error).message}`);
    } finally {
      setBusyCode(null);
    }
  };

// ……（省略：弹窗头部与标准表格 JSX——标题「关联标准 — {参数名}」、描述
// 「参数编码 {code}；已关联 {n} 项（toggle 即时保存）」、行内按钮按
// linked.has 切换「关联」/「解除关联」、busyCode 逐行禁用，
// 见仓库原文 124-176 行）……