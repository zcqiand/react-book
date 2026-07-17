// src/components/BatchExperiment.tsx
import { useState } from 'react';

function BatchExperiment() {
  const [count, setCount] = useState<number>(0);

  function handleClick() {
    // 连续三次 setCount
    setCount(count + 1);  // 第一次：count 0 -> 1
    setCount(count + 1);  // 第二次：count 0 -> 1（基于旧值）
    setCount(count + 1);  // 第三次：count 0 -> 1（基于旧值）

    // 打印时 count 还是 0
    console.log('三次 setCount 之后:', count);  // 输出 0
  }

  return (
    <div>
      <p>当前计数：{count}</p>
      <button onClick={handleClick}>快速加三次</button>
    </div>
  );
}

export default BatchExperiment;