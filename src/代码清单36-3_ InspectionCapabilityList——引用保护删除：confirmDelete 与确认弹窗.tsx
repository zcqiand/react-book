  const confirmDelete = async () => {
    if (!deleting) return;
    setDeletingBusy(true);
    setDeleteError(null);
    try {
      if (resource === "specialties") {
        await inspectionDictionaryDeleteSpecialty(deleting.code);
      } else if (resource === "objects") {
        await inspectionDictionaryDeleteObject(deleting.code);
      } else if (resource === "parameters") {
        await inspectionDictionaryDeleteParameter(deleting.code);
      } else {
        await inspectionDictionaryDeleteStandard(deleting.code);
      }
      toast.success("已删除");
      setDeleting(null);
      load();
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data
          ?.message ?? "删除失败";
      setDeleteError(msg);
    } finally {
      setDeletingBusy(false);
    }
  };

// ……（省略：行内删除按钮的 disabled={isOfficialRow(resource, item)} 与
// 新建/编辑 Dialog，见仓库原文 746-759、773-1022 行）……

      <ConfirmModal
        open={deleting !== null}
        title={`删除${TITLES[resource]}`}
        message={
          <>
            确定删除 <span className="font-mono">{deleting?.code ?? ""}</span>？
            官方数据与被引用数据不可删除。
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