// src/components/Counter.tsx
import { useState } from 'react';

function Counter() {
  // ❶ useState 返回一个数组：[当前状态值, 更新状态的函数]
  const [count, setCount] = useState<number>(0);

  return (
    <div>
      <p>当前计数：{count}</p>
      <button onClick={() => setCount(count + 1)}>
        加 1
      </button>
    </div>
  );
}

export default Counter;