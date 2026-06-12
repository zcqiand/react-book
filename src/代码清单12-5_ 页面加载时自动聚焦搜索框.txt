// src/components/SearchBar.tsx
import { useRef, useEffect } from 'react';

function SearchBar() {
  const inputRef = useRef<HTMLInputElement>(null);

  // ❶ 组件挂载后自动聚焦
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <div className="flex gap-2 p-4">
      <input
        ref={inputRef}
        type="search"
        placeholder="搜索..."
        className="border rounded px-3 py-2 flex-1"
      />
      <button className="bg-blue-500 text-white px-4 py-2 rounded">
        搜索
      </button>
    </div>
  );
}

export default SearchBar;