// src/components/ValueTracker.tsx
import { useState, useEffect, useRef } from 'react';

function ValueTracker() {
  const [value, setValue] = useState('');

  // ❶ 创建一个 ref 用于存储上次的值
  const prevValueRef = useRef<string>('');

  useEffect(() => {
    // ❷ 每次渲染后，把当前值存入 ref（此时 prevValueRef 还是旧值）
    prevValueRef.current = value;
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setValue(e.target.value);
  }

  return (
    <div>
      <input value={value} onChange={handleChange} placeholder="输入文字" />
      <p>当前值：{value}</p>
      <p>上次值（重渲染后更新）：{prevValueRef.current}</p>
    </div>
  );
}

export default ValueTracker;