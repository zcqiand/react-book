// src/components/NoDepsDemo.tsx
import { useEffect, useState } from 'react';

function NoDepsDemo() {
  const [count, setCount] = useState(0);

  // ❶ 没有第二个参数，每次渲染后都会执行
  useEffect(() => {
    console.log('Effect 执行了，当前 count:', count);
  });

  return (
    <div>
      <p>计数：{count}</p>
      <button onClick={() => setCount(c => c + 1)}>加一</button>
    </div>
  );
}

export default NoDepsDemo;