import { useState } from 'react';

function ClickCounter(): JSX.Element {
  const [count, setCount] = useState<number>(0);

  // 用法一：直接引用箭头函数作为事件处理函数
  const handleClick = (): void => {
    setCount((prev: number): number => prev + 1);
  };

  // 用法二：箭头函数接收事件参数
  const handleClickWithStep = (step: number): void => {
    setCount((prev: number): number => prev + step);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '10vh' }}>
      <h2>点击次数：{count}</h2>

      {/* 直接引用 */}
      <button
        style={{ fontSize: '1rem', padding: '0.5rem 1rem', margin: '0.5rem' }}
        onClick={handleClick}
      >
        +1
      </button>

      {/* 传递参数：需要用箭头函数包装 */}
      <button
        style={{ fontSize: '1rem', padding: '0.5rem 1rem', margin: '0.5rem' }}
        onClick={(): void => handleClickWithStep(5)}
      >
        +5
      </button>

      {/* 内联箭头函数：简单逻辑直接写 */}
      <button
        style={{ fontSize: '1rem', padding: '0.5rem 1rem', margin: '0.5rem' }}
        onClick={(): void => setCount(0)}
      >
        重置
      </button>
    </div>
  );
}

export default ClickCounter;