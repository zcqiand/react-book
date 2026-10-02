// M03.F03 数据录入 — 流程线第三环节（flowStatus='data_entry'）。
// 页面副标题：「M03.F03 样品检测数据录入与人工改判（flowStatus=data_entry）」

// ……（省略：import 区与列表页主体，见仓库原文 15-180 行）……

  useEffect(() => {
    if (!open || !receipt) return;
    (async () => {
      try {
        // 样品 + 参数并发；检测记录契约只支持 sampleId 过滤（无 receiptId 参数），
        // 样品到齐后按 sampleId 归集。
        const [sItems, pItems] = await Promise.all([
          samplesListSamples({ receiptId: receipt.id, page: 1, pageSize: 50 })
            .then(
              (r) => (r.data?.items ?? []) as Array<{ id: string; sampleCode: string }>,
            )
            .catch(() => [] as Array<{ id: string; sampleCode: string }>),
          inspectionDictionaryListParameters({ page: 1, pageSize: 200 })
            .then((r) => (r.data?.items ?? []) as InspectionParameter[])
            .catch(() => [] as InspectionParameter[]),
        ]);
        const recordPages = await Promise.all(
          sItems.map((s) =>
            testRecordsListTestRecords({ sampleId: s.id, page: 1, pageSize: 200 }).catch(
              () => null,
            ),
          ),
        );
        // ……（省略：records 按 `${sampleId}#${parameterCode}` 归集与初选，
        // 见仓库原文 227-235 行）……
      } catch (e) {
        toast.error((e as Error).message);
      }
    })();
  }, [open, receipt]);

  const ModelComponent = resolveParamInterfaceModel(
    receipt.categoryCode === "cement" ? "cement-compress" : "default",
  );

  async function handleSave() {
    if (!receipt || !selectedSampleId || !activeParamCode) return;
    setSubmitting(true);
    try {
      const body = {
        sampleId: selectedSampleId,
        parameterCode: activeParamCode,
        result: rec?.result ?? "",
        verdict: rec?.verdict ?? "",
        standardCode: rec?.standardCode ?? "",
        requirement: rec?.requirement ?? "",
      };
      if (rec?.id) {
        await testRecordsUpdateTestRecord(rec.id, body);
      } else {
        await testRecordsCreateTestRecord(body);
      }
      toast.success("检测记录已保存");
      onSaved();
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setSubmitting(false);
    }
  }

// ……（省略：弹窗 JSX——标题「录入结果 — {委托书编号}」、描述「选择样品 +
// 检测参数后填写检测结果与单项评定。」、样品/检测参数两个下拉、模型卡挂载与
// 「保存」按钮（M03.F03.I02），见仓库原文 279-372 行）……