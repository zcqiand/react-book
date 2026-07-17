// src/StateVsRefDemo.tsx
import { useState, useRef, useEffect } from 'react';

function StateVsRefDemo() {
  // ❶ 用 state 存储值
  const [count, setCount] = useState(0);

  // ❷ 用 ref 存储同一个值
  const countRef = useRef(0);

  function handleClick() {
    // 更新 state：会触发重渲染
    setCount(count + 1);

    // 更新 ref：不会触发重渲染
    countRef.current = countRef.current + 1;
  }

  return (
    <div>
      <p>state 当前值：{count}</p>
      <p>ref 当前值（不触发重渲染，只有下次重渲染时才会更新显示）：{countRef.current}</p>
      <button onClick={handleClick}>点击 +1</button>
    </div>
  );
}

export default StateVsRefDemo;