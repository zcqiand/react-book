// M06.F05 计算方法维护 — 列表 + Dialog 弹窗。
//
// 复合主键：(inspectionObjectCode, inspectionParameterCode)——契约 PUT/DELETE
// /api/calculation-methods/{objectCode}/{parameterCode}（orval 组合键寻址，无 id 列）。
// 契约 list 参数只有 inspectionObjectCode/inspectionParameterCode（无 keyword/
// page/pageSize）——关键字搜索改为前端过滤。

// ……（省略：import 与状态区，见仓库原文 7-121 行）……

  /** 契约 list 无 keyword 参数——前端按 组合键/备注 模糊过滤。 */
  const kw = keyword.trim().toLowerCase();
  const matchesKeyword = (row: CalcRule): boolean =>
    !kw ||
    row.inspectionObjectCode.toLowerCase().includes(kw) ||
    row.inspectionParameterCode.toLowerCase().includes(kw) ||
    (row.remark ?? "").toLowerCase().includes(kw);

// ……（省略：字典反查 Map 与加载 useEffect，见仓库原文 130-146 行）……

                {items.filter(matchesKeyword).map((row) => (
                  <TableRow
                    key={`${row.inspectionObjectCode}/${row.inspectionParameterCode}`}
                  >

// ……（省略：单元格与新建/编辑弹窗，见仓库原文 277-481 行）……

      <ConfirmModal
        open={deleting !== null}
        title="删除计算方法"
        message={
          <>
            确定删除
            <span className="font-mono">
              {" "}
              {deleting?.inspectionObjectCode} / {deleting?.inspectionParameterCode}{" "}
            </span>
            ？
            {deleteError && (
              <div role="alert" className="mt-2 text-red-600">
                {deleteError}
              </div>
            )}
          </>
        }
        loading={deletingBusy}
        onConfirm={confirmDelete}
        onCancel={() => {
          setDeleting(null);
          setDeleteError(null);
        }}
      />