const SUBSCRIBE_FIELDS: FieldDef[] = [
  { name: "clientId", label: "Client ID", required: true, placeholder: "lab-management" },
  { name: "expireTime", label: "到期时间", placeholder: "2027-01-01T00:00:00Z（留空=永久）" },
];

// ……（省略：订阅 mutation 与 clientsQ 名称解析，见仓库原文 85-132 行）……

      <CrudDialog
        open={subscribeOpen}
        onOpenChange={setSubscribeOpen}
        title="订阅应用"
        description="输入应用 Client ID 与（可选）到期时间。订阅后租户内的角色可分配菜单权限。"
        fields={SUBSCRIBE_FIELDS}
        submitText="创建"
        loading={subscribeMut.isPending}
        onSubmit={async (values) => {
          await subscribeMut.mutateAsync({
            clientId: String(values.clientId ?? "").trim(),
            expireTime: values.expireTime ? String(values.expireTime) : undefined,
          });
          setSubscribeOpen(false);
        }}
      />

// ……（省略：编辑订阅弹窗，见仓库原文 233-258 行）……

      <ConfirmDialog
        open={Boolean(removeTarget)}
        onOpenChange={(o) => !o && setRemoveTarget(null)}
        title={`取消订阅「${removeTarget?.clientId ?? ""}」？`}
        description="租户下该应用的所有角色菜单授权将一并清除。不可撤销。"
        confirmText="取消订阅"
        destructive
        loading={removeMut.isPending}
        onConfirm={async () => {
          if (!removeTarget) return;
          await removeMut.mutateAsync(removeTarget.clientId);
          setRemoveTarget(null);
        }}
      />