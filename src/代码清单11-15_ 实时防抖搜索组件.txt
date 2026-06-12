// src/components/DebouncedSearch.tsx
import { useEffect, useState } from 'react';

interface SearchResult {
  id: number;
  title: string;
}

function DebouncedSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (query.trim() === '') {
      setResults([]);
      return;
    }

    setLoading(true);

    // ❶ 防抖：500ms 后才发送请求
    const timeoutId = setTimeout(async () => {
      try {
        // 模拟 API 调用
        const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
        const data: SearchResult[] = await response.json();
        setResults(data);
      } catch (err) {
        console.error('搜索失败：', err);
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 500);

    // ❷ 清理函数：query 变化时清除上一个定时器
    return () => {
      clearTimeout(timeoutId);
    };
  }, [query]); // ❸ query 变化触发新的 effect

  return (
    <div>
      <h2>实时搜索</h2>
      <input
        type="text"
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="输入搜索关键字..."
        style={{ padding: '8px', width: '300px' }}
      />
      {loading && <p>搜索中...</p>}
      {!loading && results.length > 0 && (
        <ul>
          {results.map(r => (
            <li key={r.id}>{r.title}</li>
          ))}
        </ul>
      )}
      {!loading && query && results.length === 0 && (
        <p>未找到结果</p>
      )}
    </div>
  );
}

export default DebouncedSearch;