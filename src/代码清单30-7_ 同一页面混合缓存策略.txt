// app/dashboard/page.tsx
export default async function DashboardPage() {
  // 导航菜单变化少，使用 ISR 策略
  const menuRes = await fetch("https://api.example.com/menu", {
    next: { revalidate: 3600 },
  });
  const menu = await menuRes.json();

  // 用户数据需要实时，每次请求重新获取
  const statsRes = await fetch("https://api.example.com/stats", {
    cache: "no-store",
  });
  const stats = await statsRes.json();

  return (
    <main>
      <nav>
        {menu.items.map((item: { label: string; href: string }) => (
          <a key={item.href} href={item.href}>{item.label}</a>
        ))}
      </nav>
      <section>
        <p>今日活跃：{stats.activeUsers}</p>
      </section>
    </main>
  );
}