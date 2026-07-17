import { useState, useEffect, useCallback } from 'react';

// ❶ 状态接口：明确区分 data | loading | error 三种状态
interface FetchState<T> {
  data: T | null;       // T 是调用时确定的类型
  loading: boolean;     // loading 由 Hook 自己管理
  error: Error | null;  // error 的类型永远是 Error
}

// ❷ useFetch 的类型签名
function useFetch<T>(url: string): FetchState<T> & { refetch: () => void } {
  const [state, setState] = useState<FetchState<T>>({
    data: null,
    loading: true,
    error: null,
  });

  const fetchData = useCallback(() => {
    let cancelled = false;

    setState((prev) => ({ ...prev, loading: true }));

    async function load() {
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        const json: T = await response.json();

        if (!cancelled) {
          setState({ data: json, loading: false, error: null });
        }
      } catch (err) {
        if (!cancelled) {
          setState({ data: null, loading: false, error: err as Error });
        }
      }
    }

    load();
    return () => { cancelled = true; };
  }, [url]);

  useEffect(() => {
    const cleanup = fetchData();
    return cleanup;
  }, [fetchData]);

  return { ...state, refetch: fetchData };
}

// ❸ 使用时 T 被推断为 User[]
interface User {
  id: number;
  name: string;
  email: string;
}

function UserList() {
  const { data: users, loading, error, refetch } = useFetch<User[]>('/api/users');

  if (loading) return <p>加载中...</p>;
  if (error) return <p>加载失败：{error.message}</p>;

  return (
    <div>
      <button onClick={refetch}>刷新</button>
      <ul>
        {users?.map((user) => (
          <li key={user.id}>{user.name} - {user.email}</li>
        ))}
      </ul>
    </div>
  );
}

export { useFetch, UserList };