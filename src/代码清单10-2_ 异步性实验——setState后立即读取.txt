// src/components/AsyncExperiment.tsx
import { useState } from 'react';

function AsyncExperiment() {
  const [count, setCount] = useState<number>(0);

  function handleClick() {
    // ❶ 调用 setCount 设置为 5
    setCount(5);

    // ❷ 立即读取 count——此时还是 0，不是 5
    console.log('setCount 之后立即读取:', count);  // 输出 0
  }

  return (
    <div>
      <p>当前计数：{count}</p>
      <button onClick={handleClick}>设置为 5 并打印</button>
    </div>
  );
}

export default AsyncExperiment;