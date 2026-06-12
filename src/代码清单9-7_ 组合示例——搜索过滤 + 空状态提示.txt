// src/components/UserSearchList.tsx
import { useState } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  department: string;
  role: 'admin' | 'editor' | 'viewer';
}

const INITIAL_USERS: User[] = [
  { id: 'u1', name: '张三', email: 'zhangsan@example.com', department: '技术部', role: 'admin' },
  { id: 'u2', name: '李四', email: 'lisi@example.com', department: '产品部', role: 'editor' },
  { id: 'u3', name: '王五', email: 'wangwu@example.com', department: '技术部', role: 'viewer' },
  { id: 'u4', name: '赵六', email: 'zhaoliu@example.com', department: '运营部', role: 'editor' },
  { id: 'u5', name: '孙七', email: 'sunqi@example.com', department: '技术部', role: 'viewer' },
];

function UserSearchList() {
  const [users] = useState<User[]>(INITIAL_USERS);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterRole, setFilterRole] = useState<string>('all');

  //❶过滤逻辑：根据搜索词和角色筛选
  const filteredUsers = users.filter(user => {
    const matchesSearch = searchQuery === '' ||
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesRole = filterRole === 'all' || user.role === filterRole;

    return matchesSearch && matchesRole;
  });

  // ❷ 空状态条件渲染
  const isEmpty = filteredUsers.length === 0;
  const hasSearched = searchQuery !== '' || filterRole !== 'all';

  return (
    <div className="user-search-list">
      <h2>用户管理</h2>

      {/* 搜索和过滤控件 */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="搜索用户名或邮箱..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <select
          value={filterRole}
          onChange={(e) => setFilterRole(e.target.value)}
        >
          <option value="all">全部角色</option>
          <option value="admin">管理员</option>
          <option value="editor">编辑</option>
          <option value="viewer">访客</option>
        </select>
      </div>

      {/* 结果统计 */}
      <p className="result-count">
        共 {filteredUsers.length} 位用户
      </p>

      {/*❸ 列表渲染 + key */}
      {isEmpty ? (
        <div className="empty-state">
          {hasSearched ? (
            <p>没有找到匹配「{searchQuery}」的用户，请尝试其他关键词</p>
          ) : (
            <p>暂无用户数据</p>
          )}
        </div>
      ) : (
        <ul className="user-list">
          {filteredUsers.map(user => (
            <li key={user.id} className="user-item">
              <div className="user-info">
                <span className="user-name">{user.name}</span>
                <span className={`role-badge role-${user.role}`}>
                  {user.role === 'admin' ? '管理员' :
                   user.role === 'editor' ? '编辑' : '访客'}
                </span>
              </div>
              <div className="user-email">{user.email}</div>
              <div className="user-dept">{user.department}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default UserSearchList;