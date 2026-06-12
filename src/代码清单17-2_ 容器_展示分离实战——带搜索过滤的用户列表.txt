import { useState, useEffect } from 'react';

// 数据类型
interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'editor' | 'viewer';
}

// ===== 展示组件 =====
interface UserListViewProps {
  users: User[];
  keyword: string;
  onKeywordChange: (keyword: string) => void;
  onDelete: (id: number) => void;
}

function UserListView({ users, keyword, onKeywordChange, onDelete }: UserListViewProps) {
  return (
    <div>
      <input
        type="text"
        value={keyword}
        onChange={(e) => onKeywordChange(e.currentTarget.value)}
        placeholder="搜索用户..."
      />
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <span>{user.name}</span>
            <span>{user.email}</span>
            <span className="badge">{user.role}</span>
            <button onClick={() => onDelete(user.id)}>删除</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ===== 容器组件 =====
function UserListContainer() {
  const [users, setUsers] = useState<User[]>([]);
  const [keyword, setKeyword] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/users')
      .then((res) => res.json())
      .then((data) => { setUsers(data); setLoading(false); });
  }, []);

  const filteredUsers = users.filter(
    (u) => u.name.includes(keyword) || u.email.includes(keyword)
  );

  const handleDelete = (id: number) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  if (loading) return <div className="skeleton" />;

  return (
    <UserListView
      users={filteredUsers}
      keyword={keyword}
      onKeywordChange={setKeyword}
      onDelete={handleDelete}
    />
  );
}

export { UserListContainer };