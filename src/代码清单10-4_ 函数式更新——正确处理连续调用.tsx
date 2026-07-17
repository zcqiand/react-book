// src/components/CounterFunctional.tsx
import { useState } from 'react';

function CounterFunctional() {
  const [count, setCount] = useState<number>(0);

  function handleClick() {
    // ❶ 函数式更新：传入一个函数，参数是当前状态
    setCount(prev => prev + 1);  // prev = 0，返回 1
    setCount(prev => prev + 1);  // prev = 1，返回 2
    setCount(prev => prev + 1);  // prev = 2，返回 3
  }

  console.log('渲染时 count:', count);  // 最终输出 3

  return (
    <div>
      <p>当前计数：{count}</p>
      <button onClick={handleClick}>快速加三次</button>
    </div>
  );
}

export default CounterFunctional;