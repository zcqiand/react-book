// app/layout.tsx — 根布局（所有页面共享）
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "我的应用",
  description: "示例应用",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}

// app/page.tsx — 首页使用 SSG（营销内容，构建时预渲染）
// 代码见 30.3.3 节的 SSG 示例

// app/products/[id]/page.tsx — 商品详情使用 ISR
// 代码见 30.3.4 节的 ISR 示例

// app/search/page.tsx — 搜索页使用 SSR
export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;

  if (!q) {
    return <main><p>请输入搜索关键词</p></main>;
  }

  const response = await fetch(
    `https://api.example.com/search?q=${encodeURIComponent(q)}`,
    { cache: "no-store" }
  );
  const results: Array<{ id: string; title: string }> = await response.json();

  return (
    <main>
      <h1>搜索结果：{q}</h1>
      <ul>
        {results.map((item) => (
          <li key={item.id}>{item.title}</li>
        ))}
      </ul>
    </main>
  );
}

// app/admin/page.tsx — 管理后台使用 CSR
// 代码见 30.3.5 节的 CSR 示例（'use client'）