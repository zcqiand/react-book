// app/users/page.tsx
import { db } from "@/lib/database";
import SearchBar from "./components/SearchBar";
import UserList from "./components/UserList";
import EditDialog from "./components/EditDialog";

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

// 这是 Server Component：直接访问数据库
export default async function UsersPage() {
  const users: User[] = await db.query(
    "SELECT id, name, email, role FROM users ORDER BY name"
  );

  return (
    <main>
      <h1>用户管理</h1>
      {/* Server Component 渲染 Client Component */}
      <SearchBar />
      <UserList users={users} />
      <EditDialog />
    </main>
  );
}