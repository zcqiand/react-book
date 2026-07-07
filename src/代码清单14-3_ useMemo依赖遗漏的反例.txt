function SearchResults({ query, items }: { query: string; items: string[] }) {
  //  错误：遗漏了 query 依赖
  const filtered = useMemo(
    () => items.filter(item => item.includes(query)),
    [items] // query 没有包含在依赖数组中！
  );

  return <ul>{filtered.map(item => <li key={item}>{item}</li>)}</ul>;
}