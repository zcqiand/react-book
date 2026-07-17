const UserList = () => {
  const [users, setUsers] = useState<User[]>([])
  const [roles, setRoles] = useState<Role[]>([])
  useEffect(() => {
    Promise.all([fetchUsers(), fetchRoles()]).then(([u, r]) => { setUsers(u); setRoles(r) })
  }, [])
  const handleBindRole = async (userId: string, roleId: string) => {
    const next = await updateUserRole(userId, roleId)             // PATCH /users/:id
    setUsers(prev => prev.map(u => u.id === userId ? next : u))    // 局部更新避免全量拉
  }
  return (
    <Table rowKey="id" dataSource={users} columns={[
      { title: '账号', dataIndex: 'username' },
      { title: '角色', render: (u: User) => (
          <Select value={u.roleId} onChange={v => handleBindRole(u.id, v)} options={...} />
        ) },
    ]} />
  )
}