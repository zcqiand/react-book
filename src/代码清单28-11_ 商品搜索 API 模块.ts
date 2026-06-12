// src/api/products.ts
export async function searchProducts(
  keyword: string
): Promise<{ id: number; name: string; price: number }[]> {
  const res = await fetch(`/api/products?q=${keyword}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}