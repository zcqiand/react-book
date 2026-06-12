import { useState, useEffect, useCallback } from 'react';

// 第一步：定义数据类型
interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'editor' | 'viewer';
}

// 第二步：定义 Props 类型
interface UserCardListProps {
  apiEndpoint: string;
  onSelect: (user: User) => void;
  filterRole?: User['role']; // 利用索引类型引用 User 的 role 字段
}

// 第三步：定义 Hook 返回值类型
interface UseUsersResult {
  users: User[];
  loading: boolean;
  error: Error | null;
  refetch: () => void;
}

// 第四步：自定义 Hook——封装数据获取逻辑
function useUsers(url: string): UseUsersResult {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchUsers = useCallback(() => {
    let cancelled = false;
    setLoading(true);

    async function load() {
      try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data: User[] = await response.json();
        if (!cancelled) {
          setUsers(data);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) setError(err as Error);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => { cancelled = true; };
  }, [url]);

  useEffect(() => {
    const cleanup = fetchUsers();
    return cleanup;
  }, [fetchUsers]);

  return { users, loading, error, refetch: fetchUsers };
}

// 第五步：组件——使用类型安全的 Props 和事件
function UserCardList({ apiEndpoint, onSelect, filterRole }: UserCardListProps) {
  const { users, loading, error, refetch } = useUsers(apiEndpoint);

  // 事件处理函数：类型由 onClick 的上下文自动推断
  const handleClick = (user: User) => {
    onSelect(user);
  };

  const filteredUsers = filterRole
    ? users.filter((u) => u.role === filterRole)
    : users;

  if (loading) return <div className="skeleton" />;
  if (error) return <div className="error">加载失败：{error.message}</div>;

  return (
    <div>
      <button onClick={refetch}>刷新</button>
      {filteredUsers.length === 0 ? (
        <p>暂无数据</p>
      ) : (
        <ul>
          {filteredUsers.map((user) => (
            <li key={user.id} onClick={() => handleClick(user)}>
              <strong>{user.name}</strong>
              <span>{user.email}</span>
              <span className="badge">{user.role}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export { UserCardList };
export type { User, UserCardListProps };