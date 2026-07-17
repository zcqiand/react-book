// app/users/page.tsx
// Server Component：数据获取层
import { db } from "@/lib/database";
import UserListClient from "./UserListClient";

interface UserRow {
  id: number;
  name: string;
  email: string;
  role: string;
}

export default async function UsersPage() {
  const users: UserRow[] = await db.query(
    "SELECT id, name, email, role FROM users ORDER BY name"
  );

  return (
    <main>
      <h1>用户管理</h1>
      <p>共 {users.length} 名用户</p>
      {/* 将数据传递给 Client Component 处理交互 */}
      <UserListClient initialUsers={users} />
    </main>
  );
}