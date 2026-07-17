// app/users/UserListClient.tsx
'use client';

import { useState } from "react";

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

interface UserListClientProps {
  initialUsers: User[];
}

export default function UserListClient({ initialUsers }: UserListClientProps) {
  const [keyword, setKeyword] = useState("");
  const filtered = initialUsers.filter(
    (u) =>
      u.name.includes(keyword) || u.email.includes(keyword)
  );

  return (
    <div>
      <input
        type="text"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        placeholder="搜索用户..."
      />
      <ul>
        {filtered.map((user) => (
          <li key={user.id}>
            {user.name} ({user.email}) - {user.role}
          </li>
        ))}
      </ul>
      {filtered.length === 0 && <p>没有匹配的用户</p>}
    </div>
  );
}