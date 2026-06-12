// src/components/CounterFix.tsx
import { useEffect, useState } from 'react';

function CounterFix() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      // ❶ 使用函数式更新，React 会把前一个状态值传入
      setCount(prev => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []); // 空数组即可，函数式更新不依赖外部变量

  return <p>计数：{count}</p>;
}

export default CounterFix;