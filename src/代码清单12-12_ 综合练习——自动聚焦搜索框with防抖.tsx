// src/components/DebouncedSearch.tsx
import { useState, useRef, useEffect } from 'react';

function DebouncedSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<string[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  // ❶ 存储防抖定时器 ID
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ❷ 输入框的 ref，用于自动聚焦
  const inputRef = useRef<HTMLInputElement>(null);

  // ❸ 组件挂载时自动聚焦到输入框
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // ❹ 搜索函数，模拟异步数据获取
  async function performSearch(searchQuery: string) {
    setIsSearching(true);
    // 模拟 API 调用
    await new Promise(resolve => setTimeout(resolve, 500));
    const mockResults = [
      `${searchQuery} 的结果一`,
      `${searchQuery} 的结果二`,
      `${searchQuery} 的结果三`,
    ];
    setResults(mockResults);
    setIsSearching(false);
  }

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;
    setQuery(value);

    // ❺ 防抖：每次输入时清除上一次的定时器
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    // 设置新的定时器，300ms 后执行搜索
    debounceRef.current = setTimeout(() => {
      performSearch(value);
    }, 300);
  }

  // 组件卸载时清除定时器
  useEffect(() => {
    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, []);

  return (
    <div className="p-4 max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">搜索（带防抖）</h2>
      <div className="flex gap-2 mb-4">
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={handleInputChange}
          placeholder="输入搜索内容..."
          className="border rounded px-3 py-2 flex-1"
        />
        <button
          onClick={() => inputRef.current?.focus()}
          className="border rounded px-3 py-2"
        >
          聚焦
        </button>
      </div>
      {isSearching && <p className="text-gray-500">搜索中...</p>}
      <ul className="mt-4 space-y-2">
        {results.map((result, index) => (
          <li key={index} className="p-2 bg-gray-100 rounded">
            {result}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DebouncedSearch;