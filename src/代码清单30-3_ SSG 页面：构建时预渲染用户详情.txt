// app/users/[id]/page.tsx
interface User {
  id: number;
  name: string;
  email: string;
  bio: string;
}

// 告诉 Next.js 在构建时预渲染哪些路径
export async function generateStaticParams() {
  const response = await fetch("https://api.example.com/users");
  const users: User[] = await response.json();

  return users.map((user) => ({
    id: String(user.id),
  }));
}

export default async function UserProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  // force-cache: 构建时获取一次，缓存结果用于所有后续请求
  const response = await fetch(`https://api.example.com/users/${id}`, {
    cache: "force-cache",
  });
  const user: User = await response.json();

  return (
    <main>
      <h1>{user.name}</h1>
      <p>{user.email}</p>
      <p>{user.bio}</p>
    </main>
  );
}