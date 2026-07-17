// src/components/EmptyDepsDemo.tsx
import { useEffect, useState } from 'react';

function EmptyDepsDemo() {
  const [data, setData] = useState<string | null>(null);

  useEffect(() => {
    // ❶ 空数组意味着：只在组件挂载到 DOM 时执行一次
    console.log('组件挂载，发送一次请求');

    // 模拟数据获取
    const timer = setTimeout(() => {
      setData('这是从服务器获取的数据');
    }, 1000);

    // 返回的清理函数
    return () => {
      clearTimeout(timer);
    };
  }, []); // ❷ 空数组

  return (
    <div>
      <p>数据：{data ?? '加载中...'}</p>
    </div>
  );
}

export default EmptyDepsDemo;