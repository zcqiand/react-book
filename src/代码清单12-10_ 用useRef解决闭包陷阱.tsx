// src/components/ClosureTrapFixed.tsx
import { useState, useEffect, useRef } from 'react';

function ClosureTrapFixed() {
  const [count, setCount] = useState(0);

  // ❶ 用 ref 存储最新的 count 值
  const countRef = useRef(0);

  // ❷ 每次渲染后同步最新 count 到 ref
  useEffect(() => {
    countRef.current = count;
  });

  useEffect(() => {
    const id = setInterval(() => {
      // ❸ 读取 ref.current 获取最新值，而不是闭包中的旧值
      setCount(countRef.current + 1);
    }, 1000);

    return () => clearInterval(id);
  }, []); // 空依赖数组，定时器只创建一次

  return <p>计数：{count}</p>;
}

export default ClosureTrapFixed;