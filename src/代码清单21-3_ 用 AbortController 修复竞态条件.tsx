// src/components/UserDetail.tsx（修复版）

import { useState, useEffect } from 'react';

interface UserDetail {
  id: number;
  name: string;
  email: string;
  bio: string;
}

function UserDetail({ userId }: { userId: number }) {
  const [user, setUser] = useState<UserDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    setLoading(true);
    setError(null);

    fetch(`/api/users/${userId}`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setUser(data);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setError(err.message);
        setLoading(false);
      });

    // 清理函数：取消当前请求
    return () => controller.abort();
  }, [userId]);

  if (loading) return <p>加载中...</p>;
  if (error) return <p>加载失败：{error}</p>;

  return (
    <div>
      <h2>{user?.name}</h2>
      <p>{user?.email}</p>
      <p>{user?.bio}</p>
    </div>
  );
}

export default UserDetail;