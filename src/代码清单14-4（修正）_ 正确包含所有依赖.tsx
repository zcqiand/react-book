const filtered = useMemo(
  () => items.filter(item => item.includes(query)),
  [items, query] //  正确：包含所有依赖
);