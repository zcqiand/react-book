// app/page.tsx
export default async function HomePage() {
  // 第一次 fetch：实际发起网络请求
  const res1 = await fetch("https://api.example.com/config");
  const config = await res1.json();

  // 同一次渲染中，相同 URL + 相同选项的 fetch 会复用结果
  // 不会重复发起网络请求（这是去重，不是缓存）
  const res2 = await fetch("https://api.example.com/config");
  const configAgain = await res2.json();

  // config 和 configAgain 的值相同，但只发了一次请求
  return <main>{/* ... */}</main>;
}