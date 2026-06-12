// src/components/UserList.tsx
import { useState, useEffect } from "react";

interface User {
  id: number;
  name: string;
}

interface UserListProps {
  fetchUsers: () => Promise<User[]>;
}

export function UserList({ fetchUsers }: UserListProps) {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchUsers()
      .then((data) => setUsers(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [fetchUsers]);

  if (loading) return <p>加载中...</p>;
  if (error) return <p>加载失败：{error}</p>;

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}