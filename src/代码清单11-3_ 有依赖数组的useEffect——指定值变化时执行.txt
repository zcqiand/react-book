// src/components/DepsDemo.tsx
import { useEffect, useState } from 'react';

interface User {
  id: number;
  name: string;
}

function DepsDemo({ userId }: { userId: number }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // ❶ 依赖数组中有 userId
    // userId 变化时，这个 effect 会重新执行
    setLoading(true);

    console.log('获取用户数据，userId:', userId);

    fetch(`/api/users/${userId}`)
      .then(res => res.json())
      .then((data: User) => {
        setUser(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));

  }, [userId]); // ❷ userId 作为依赖项

  return (
    <div>
      {loading ? (
        <p>加载中...</p>
      ) : user ? (
        <p>用户：{user.name}</p>
      ) : (
        <p>无数据</p>
      )}
    </div>
  );
}

export default DepsDemo;