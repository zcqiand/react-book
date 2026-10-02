// M06.F06 技术要求维护 — 列表 + 多维筛选 + Dialog 弹窗。
//
// 复合主键：(inspectionObjectCode, inspectionParameterCode, judgmentStandardCode)——
// 契约 PUT/DELETE /api/technical-requirements/{o}/{p}/{j}（orval 三段组合键寻址，无 id 列）；
// 多维筛选：brand / model / grade / spec（M06.F06.I01）。

// ……（省略：import、状态与四维客户端过滤及列表，见仓库原文 6-526 行）……

      <ConfirmModal
        open={deleting !== null}
        title="删除技术要求"
        message={
          <>
            确定删除
            <span className="font-mono">
              {" "}
              {deleting?.inspectionObjectCode}/{deleting?.inspectionParameterCode}
            </span>{" "}
            的技术要求？被引用的技术要求不可删除（M06.F06.I05 引用保护）。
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