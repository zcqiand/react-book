import { useState, useEffect } from 'react';

interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'editor' | 'viewer';
}

// ===== 拆分前：一个组件里塞了所有东西 =====
function UserDashboard() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    fetch('/api/users')
      .then((res) => res.json())
      .then((data) => { setUsers(data); setLoading(false); })
      .catch((err) => { setError(err); setLoading(false); });
  }, []);

  if (loading) return <div className="skeleton" />;
  if (error) return <div className="error">{error.message}</div>;

  return (
    <div className="dashboard">
      <h2>用户列表</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <span>{user.name}</span>
            <span>{user.email}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ===== 拆分后：容器 + 展示 =====

// 展示组件：只接收数据，纯渲染，不关心数据从哪来
interface UserDashboardViewProps {
  users: User[];
}

function UserDashboardView({ users }: UserDashboardViewProps) {
  return (
    <div className="dashboard">
      <h2>用户列表</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <span>{user.name}</span>
            <span>{user.email}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// 容器组件：负责数据获取和状态管理，把处理好的数据传给展示组件
function UserDashboardContainer() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    fetch('/api/users')
      .then((res) => res.json())
      .then((data) => { setUsers(data); setLoading(false); })
      .catch((err) => { setError(err); setLoading(false); });
  }, []);

  if (loading) return <div className="skeleton" />;
  if (error) return <div className="error">{error.message}</div>;

  return <UserDashboardView users={users} />;
}