// app/users/components/SearchBar.tsx
'use client';

import { useState } from "react";

export default function SearchBar() {
  const [keyword, setKeyword] = useState("");

  return (
    <div>
      <input
        type="text"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        placeholder="搜索用户..."
      />
    </div>
  );
}