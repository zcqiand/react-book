// src/components/UserDetail.tsx（反例）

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

  // 没有取消机制
  useEffect(() => {
    setLoading(true);
    fetch(`/api/users/${userId}`)
      .then((res) => res.json())
      .then((data) => {
        setUser(data);
        setLoading(false);
      });
  }, [userId]);

  if (loading) return <p>加载中...</p>;

  return (
    <div>
      <h2>{user?.name}</h2>
      <p>{user?.email}</p>
      <p>{user?.bio}</p>
    </div>
  );
}

export default UserDetail;