// src/components/SearchBug.tsx
import { useEffect, useState } from 'react';

function SearchBug({ keyword }: { keyword: string }) {
  const [results, setResults] = useState<string[]>([]);

  useEffect(() => {
    // ❶ 模拟搜索请求
    const timeoutId = setTimeout(() => {
      console.log('搜索关键字：', keyword);
      // 假设这是异步搜索，结果返回后更新状态
      setResults([`关于「${keyword}」的结果1`, `关于「${keyword}」的结果2`]);
    }, 500);

    return () => clearTimeout(timeoutId);
  }, []); // ❷ 空数组——这是 bug 的根源

  return (
    <div>
      <p>搜索：{keyword}</p>
      <ul>
        {results.map((r, i) => <li key={i}>{r}</li>)}
      </ul>
    </div>
  );
}

export default SearchBug;