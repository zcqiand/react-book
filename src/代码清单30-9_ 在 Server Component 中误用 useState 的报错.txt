// app/broken/page.tsx
// 没有 'use client'，这是 Server Component

import { useState } from "react"; // 这行不会报错

export default function BrokenPage() {
  const [count, setCount] = useState(0); // 运行时报错！
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}