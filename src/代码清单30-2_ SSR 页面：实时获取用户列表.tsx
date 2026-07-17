// app/users/page.tsx
interface User {
  id: number;
  name: string;
  email: string;
}

export default async function UsersPage() {
  // cache: "no-store" 确保每次请求都重新获取数据
  const response = await fetch("https://api.example.com/users", {
    cache: "no-store",
  });
  const users: User[] = await response.json();

  return (
    <main>
      <h1>用户列表</h1>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <span>{user.name}</span>
            <span>{user.email}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}