// app/counter/page.tsx
// 这是一个 Server Component（没有 'use client' 标记）
import { useState } from "react";

export default function CounterPage() {
  //  错误：在 Server Component 中使用了 useState
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>计数: {count}</p>
      {/*  错误：Server Component 不能处理 onClick 事件 */}
      <button onClick={() => setCount(count + 1)}>加1</button>
    </div>
  );
}