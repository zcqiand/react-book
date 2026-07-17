import { useState, useEffect } from 'react';

function ClosureTrapFunctional() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      // ❶ 函数式更新：不依赖外部的 count 值
      setCount(prev => prev + 1);
    }, 1000);

    return () => clearInterval(id);
  }, []);

  return <p>计数：{count}</p>;
}