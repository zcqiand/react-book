// src/components/SearchFix.tsx
import { useEffect, useState } from 'react';

function SearchFix({ keyword }: { keyword: string }) {
  const [results, setResults] = useState<string[]>([]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      console.log('搜索关键字：', keyword);
      setResults([`关于「${keyword}」的结果1`, `关于「${keyword}」的结果2`]);
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [keyword]); // ❶ keyword 加入依赖数组，变化时重新执行

  return (
    <div>
      <p>搜索：{keyword}</p>
      <ul>
        {results.map((r, i) => <li key={i}>{r}</li>)}
      </ul>
    </div>
  );
}

export default SearchFix;