// src/components/UserList.tsx

import { useState, useEffect } from 'react';

interface User {
  id: number;
  name: string;
  email: string;
}

function UserList() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchUsers() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch('/api/users');

        if (!response.ok) {
          throw new Error(`请求失败: ${response.status}`);
        }

        const data: User[] = await response.json();

        if (!cancelled) {
          setUsers(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : '未知错误');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchUsers();

    // cleanup：防止卸载后更新状态
    return () => {
      cancelled = true;
    };
  }, []);

  // 三态渲染
  if (loading) {
    return <p>加载中...</p>;
  }

  if (error) {
    return <p>加载失败: {error}</p>;
  }

  if (users.length === 0) {
    return <p>暂无用户数据</p>;
  }

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>
          {user.name} ({user.email})
        </li>
      ))}
    </ul>
  );
}

export default UserList;