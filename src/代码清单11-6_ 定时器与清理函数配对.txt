// src/components/Stopwatch.tsx
import { useEffect, useState } from 'react';

function Stopwatch() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setSeconds(s => s + 1);
    }, 1000);

    // 清理函数：停止定时器
    return () => {
      clearInterval(interval);
    };
  }, [isRunning]); // ❶ isRunning 变化时重新执行

  return (
    <div>
      <p>计时器：{seconds} 秒</p>
      <button onClick={() => setIsRunning(!isRunning)}>
        {isRunning ? '暂停' : '开始'}
      </button>
    </div>
  );
}

export default Stopwatch;