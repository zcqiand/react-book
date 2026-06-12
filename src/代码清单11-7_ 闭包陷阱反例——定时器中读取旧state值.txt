// src/components/CounterBug.tsx
import { useEffect, useState } from 'react';

function CounterBug() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      // ❶ 每次 interval 触发时，count 的值是多少？
      setCount(count + 1); // count 是创建定时器时的快照值，始终是 0
    }, 1000);

    return () => clearInterval(interval);
  }, []); // 空数组

  return <p>计数：{count}</p>;
}

export default CounterBug;