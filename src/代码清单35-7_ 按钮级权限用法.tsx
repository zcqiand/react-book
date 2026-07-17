const UserRowActions = ({ user }: { user: User }) => (
  <HasPermission code="user.delete" fallback={<Tag>无权限</Tag>}>
    <Button danger onClick={() => remove(user.id)}>删除</Button>
  </HasPermission>
)