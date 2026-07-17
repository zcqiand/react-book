const RolePermissionEditor = ({ role, allPermissions, onSave }: Props) => {
  const [selected, setSelected] = useState<string[]>(role.permissions ?? [])
  const toggle = (code: string) =>
    setSelected(s => s.includes(code) ? s.filter(c => c !== code) : [...s, code])
  return (
    <div>
      {allPermissions.map(p => (
        <label key={p.code}>
          <Checkbox checked={selected.includes(p.code)} onChange={() => toggle(p.code)}>
            {p.name} <Text type="secondary">({p.code})</Text>
          </Checkbox>
        </label>
      ))}
      <Button type="primary" onClick={() => onSave(role.id, selected)}>
        保存权限
      </Button>
    </div>
  )
}