// src/components/CountdownTimer.tsx
import { useState, useRef, useEffect } from 'react';

function CountdownTimer({ initialSeconds }: { initialSeconds: number }) {
  const [seconds, setSeconds] = useState(initialSeconds);

  // ❶ 用 ref 存储定时器 ID，不触发重渲染
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    // ❷ 启动定时器，ID 存入 ref
    timerRef.current = setInterval(() => {
      setSeconds(prev => {
        if (prev <= 1) {
          // 倒计时结束时清除定时器
          clearInterval(timerRef.current!);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // ❸ 清理函数：组件卸载或依赖变化时清除定时器
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  return (
    <div>
      <h2>倒计时：{seconds} 秒</h2>
      {seconds === 0 && <p>时间到！</p>}
    </div>
  );
}

export default CountdownTimer;