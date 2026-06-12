// app/users/components/UserCard.tsx
'use client';

import { useState } from "react";

interface UserCardProps {
  id: number;
  name: string;
  email: string;
  role: string;
}

export default function UserCard({ id, name, email, role }: UserCardProps) {
  const [editing, setEditing] = useState(false);

  return (
    <div>
      <p>姓名: {name}</p>
      <p>邮箱: {email}</p>
      <p>角色: {role}</p>
      <button onClick={() => setEditing(true)}>编辑</button>
      {editing && (
        <form>
          <input defaultValue={name} />
          <input defaultValue={email} />
          <button type="button" onClick={() => setEditing(false)}>
            取消
          </button>
        </form>
      )}
    </div>
  );
}