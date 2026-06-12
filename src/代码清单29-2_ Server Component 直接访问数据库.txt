import { db } from "@/lib/database";

interface User {
  id: number;
  name: string;
  email: string;
}

// 注意：没有 useState，没有 useEffect，没有 'use client'
// 这是一个 async 函数，直接 await 数据库查询
async function UserList() {
  const users: User[] = await db.query("SELECT id, name, email FROM users");

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>
          {user.name} - {user.email}
        </li>
      ))}
    </ul>
  );
}

export default UserList;