// app/products/[id]/page.tsx
interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
}

export async function generateStaticParams() {
  const response = await fetch("https://api.example.com/products");
  const products: Product[] = await response.json();

  return products.map((product) => ({
    id: String(product.id),
  }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // revalidate: 60 表示最多每 60 秒重新验证一次
  const response = await fetch(
    `https://api.example.com/products/${id}`,
    { next: { revalidate: 60 } }
  );
  const product: Product = await response.json();

  return (
    <main>
      <h1>{product.name}</h1>
      <p>价格：¥{product.price}</p>
      <p>库存：{product.stock} 件</p>
    </main>
  );
}