const RoleList = () => {
  const [roles, setRoles] = useState<Role[]>([])
  const [pendingDelete, setPendingDelete] = useState<Role | null>(null)
  useEffect(() => { fetchRoles().then(setRoles) }, [])
  const columns = [
    { title: '名称', dataIndex: 'name' },
    { title: '标识', dataIndex: 'code' },
    { title: '权限数', render: (r: Role) => r.permissions?.length ?? 0 },
    { title: '操作', render: (r: Role) => (
      <HasPermission code="role.delete">
        <Button danger onClick={() => setPendingDelete(r)}>删除</Button>
      </HasPermission>
    ) },
  ]
  return <Table rowKey="id" dataSource={roles} columns={columns} />
}