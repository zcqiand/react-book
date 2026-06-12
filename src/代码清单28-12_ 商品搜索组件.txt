// src/components/ProductSearch.tsx
import { useState, useEffect } from "react";
import { searchProducts } from "../api/products";

export function ProductSearch() {
  const [keyword, setKeyword] = useState("");
  const [results, setResults] = useState<
    { id: number; name: string; price: number }[]
  >([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!keyword.trim()) {
      setResults([]);
      return;
    }

    setLoading(true);
    searchProducts(keyword)
      .then(setResults)
      .catch(() => setResults([]))
      .finally(() => setLoading(false));
  }, [keyword]);

  return (
    <div>
      <input
        placeholder="搜索商品..."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />
      {loading && <p>搜索中...</p>}
      <ul>
        {results.map((product) => (
          <li key={product.id}>
            {product.name} - ¥{product.price}
          </li>
        ))}
      </ul>
      {!loading && keyword && results.length === 0 && (
        <p>无搜索结果</p>
      )}
    </div>
  );
}