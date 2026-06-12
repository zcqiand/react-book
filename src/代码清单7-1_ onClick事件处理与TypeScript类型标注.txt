// src/components/Counter.tsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState<number>(0);

  // ❶ onClick 的类型标注：() => void
  function handleClick() {
    setCount(count + 1);
  }

  return (
    <button onClick={handleClick}>
      点击次数：{count}
    </button>
  );
}

export default Counter;