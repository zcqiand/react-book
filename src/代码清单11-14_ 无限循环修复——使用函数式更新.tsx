// src/components/InfiniteLoopFix.tsx
import { useEffect, useState } from 'react';

function InfiniteLoopFix() {
  const [data, setData] = useState<number[]>([]);

  useEffect(() => {
    console.log('Effect 执行，当前 data 长度：', data.length);
  }, [data.length]); // ❶ 只依赖长度，不依赖整个数组

  function addItem() {
    // ❷ 函数式更新不依赖外部的 data 值
    setData(prev => [...prev, prev.length + 1]);
  }

  return (
    <div>
      <p>数组长度：{data.length}</p>
      <p>数组内容：{data.join(', ')}</p>
      <button onClick={addItem}>添加元素</button>
    </div>
  );
}

export default InfiniteLoopFix;