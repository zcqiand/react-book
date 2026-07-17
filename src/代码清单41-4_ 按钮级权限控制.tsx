// 按钮级权限控制：PermissionGuard 按当前用户权限码决定是否渲染子树
<div className="flex items-center justify-between">
  <h2 className="text-2xl font-bold">用户管理</h2>
  <PermissionGuard permission="user:create">
    <button onClick={openCreate} className="px-4 py-2 bg-blue-600 text-white rounded">
      新增用户
    </button>
  </PermissionGuard>
</div>

// 行内操作按钮同样用 PermissionGuard 包裹，按钮级细粒度授权
<td className="px-4 py-2 text-right space-x-2">
  <PermissionGuard permission="user:update">
    <button onClick={() => openEdit(u)} className="text-blue-600">编辑</button>
  </PermissionGuard>
  <PermissionGuard permission="user:delete">
    <button onClick={() => setDeleteTarget(u)} className="text-red-600">删除</button>
  </PermissionGuard>
</td>