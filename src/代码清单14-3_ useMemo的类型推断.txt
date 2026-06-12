// TypeScript 自动推断 sortedProducts 是 Product[]
const sortedProducts = useMemo(
  () => products.sort((a, b) => a.price - b.price),
  [products]
);