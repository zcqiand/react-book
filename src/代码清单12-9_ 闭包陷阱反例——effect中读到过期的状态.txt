// 反例：不要这样做
import { useState, useEffect } from 'react';

function ClosureTrapBad() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // ❶ 每秒打印 count，但这个 count 是 effect 创建时的快照
    const id = setInterval(() => {
      console.log('count 的值：', count); // count 永远是 0
      setCount(count + 1); // 每次 setCount(0 + 1)，永远只加到 1
    }, 1000);

    return () => clearInterval(id);
  }, []); // 空依赖数组，effect 只创建一次

  return <p>计数：{count}</p>;
}