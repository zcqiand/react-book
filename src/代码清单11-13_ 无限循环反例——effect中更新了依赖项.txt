// src/components/InfiniteLoopBug.tsx
import { useEffect, useState } from 'react';

function InfiniteLoopBug() {
  const [data, setData] = useState<number[]>([]);

  useEffect(() => {
    console.log('Effect 执行，当前 data 长度：', data.length);

    // ❶ 模拟数据追加
    setData([...data, data.length + 1]);

  }, [data]); // ❷ data 作为依赖——每次 effect 执行 data 都变化，effect 又执行

  return (
    <div>
      <p>数组长度：{data.length}</p>
      <p>数组内容：{data.join(', ')}</p>
    </div>
  );
}

export default InfiniteLoopBug;