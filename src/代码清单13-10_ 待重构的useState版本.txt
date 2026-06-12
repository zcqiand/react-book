// src/components/UserTable.tsx
import { useState } from 'react';

interface User {
  id: number;
  name: string;
  email: string;
  status: 'active' | 'inactive' | 'pending';
}

const mockUsers: User[] = [
  { id: 1, name: '张三', email: 'zhangsan@example.com', status: 'active' },
  { id: 2, name: '李四', email: 'lisi@example.com', status: 'inactive' },
  { id: 3, name: '王五', email: 'wangwu@example.com', status: 'pending' },
  { id: 4, name: '赵六', email: 'zhaoliu@example.com', status: 'active' },
  { id: 5, name: '孙七', email: 'sunqi@example.com', status: 'active' },
];

function UserTable() {
  const [users] = useState(mockUsers);
  const [statusFilter, setStatusFilter] = useState<'all' | User['status']>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(3);
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [batchAction, setBatchAction] = useState<string | null>(null);

  // 筛选逻辑
  const filteredUsers = users.filter((user) => {
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
    const matchesSearch =
      searchQuery === '' ||
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  // 分页逻辑
  const totalPages = Math.ceil(filteredUsers.length / pageSize);
  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  // 选中逻辑
  function toggleSelect(id: number) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  function toggleSelectAll() {
    if (selectedIds.size === paginatedUsers.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(paginatedUsers.map((u) => u.id)));
    }
  }

  function handleBatchAction(action: string) {
    setBatchAction(action);
    setTimeout(() => {
      setBatchAction(null);
      setSelectedIds(new Set());
    }, 1000);
  }

  return (
    <div>
      <div className="filters">
        <input
          type="text"
          placeholder="搜索姓名或邮箱"
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setCurrentPage(1);
          }}
        />
        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value as typeof statusFilter);
            setCurrentPage(1);
          }}
        >
          <option value="all">全部状态</option>
          <option value="active">活跃</option>
          <option value="inactive">未激活</option>
          <option value="pending">待处理</option>
        </select>
      </div>

      {selectedIds.size > 0 && (
        <div className="batch-actions">
          <span>已选中 {selectedIds.size} 项</span>
          <button onClick={() => handleBatchAction('activate')}>批量激活</button>
          <button onClick={() => handleBatchAction('deactivate')}>批量停用</button>
          <button onClick={() => handleBatchAction('delete')}>批量删除</button>
        </div>
      )}

      <table>
        <thead>
          <tr>
            <th>
              <input
                type="checkbox"
                checked={selectedIds.size === paginatedUsers.length && paginatedUsers.length > 0}
                onChange={toggleSelectAll}
              />
            </th>
            <th>ID</th>
            <th>姓名</th>
            <th>邮箱</th>
            <th>状态</th>
          </tr>
        </thead>
        <tbody>
          {paginatedUsers.map((user) => (
            <tr key={user.id}>
              <td>
                <input
                  type="checkbox"
                  checked={selectedIds.has(user.id)}
                  onChange={() => toggleSelect(user.id)}
                />
              </td>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.status}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="pagination">
        <button disabled={currentPage === 1} onClick={() => setCurrentPage(1)}>
          首页
        </button>
        <button disabled={currentPage === 1} onClick={() => setCurrentPage((p) => p - 1)}>
          上一页
        </button>
        <span>
          第 {currentPage} / {totalPages} 页
        </span>
        <button disabled={currentPage === totalPages} onClick={() => setCurrentPage((p) => p + 1)}>
          下一页
        </button>
        <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(totalPages)}>
          末页
        </button>
      </div>

      {batchAction && <p>执行批量操作：{batchAction}</p>}
    </div>
  );
}

export default UserTable;