// src/components/DebouncedSearch.tsx
import { useState, useEffect } from 'react';
import useDebounce from '../hooks/useDebounce';
import useLocalStorage from '../hooks/useLocalStorage';

interface SearchResult {
  id: string;
  name: string;
}

function DebouncedSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [selectedId, setSelectedId] = useLocalStorage<string | null>('lastSelected', null);

  // ❶ 防抖处理搜索输入
  const debouncedQuery = useDebounce(query, 300);

  // ❷ 防抖值变化时执行搜索
  useEffect(() => {
    if (debouncedQuery.trim() === '') {
      setResults([]);
      return;
    }

    const controller = new AbortController();
    // 模拟搜索请求
    fetch(`/api/search?q=${encodeURIComponent(debouncedQuery)}`, {
      signal: controller.signal,
    })
      .then((res) => res.json())
      .then((data: SearchResult[]) => {
        setResults(data);
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          console.error('搜索失败:', err);
        }
      });

    return () => controller.abort();
  }, [debouncedQuery]);

  function handleSelect(id: string) {
    setSelectedId(id);
    setQuery('');
    setResults([]);
  }

  return (
    <div>
      {/* ❸ 显示已保存的选择 */}
      {selectedId && (
        <div className="saved-selection">
          已选择：{selectedId}
          <button onClick={() => setSelectedId(null)}>清除</button>
        </div>
      )}

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="输入搜索内容..."
      />

      {results.length > 0 && (
        <ul>
          {results.map((result) => (
            <li key={result.id}>
              {result.name}
              <button onClick={() => handleSelect(result.id)}>选择</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default DebouncedSearch;