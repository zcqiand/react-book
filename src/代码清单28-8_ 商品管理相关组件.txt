// src/components/ProductForm.tsx
import { useState } from "react";

interface ProductFormProps {
  onSubmit: (name: string, price: number) => void;
}

export function ProductForm({ onSubmit }: ProductFormProps) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !price.trim()) return;
    onSubmit(name.trim(), Number(price));
    setName("");
    setPrice("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="商品名称"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder="价格"
        type="number"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />
      <button type="submit">添加商品</button>
    </form>
  );
}

// src/components/ProductList.tsx
interface Product {
  id: number;
  name: string;
  price: number;
}

interface ProductListProps {
  products: Product[];
}

export function ProductList({ products }: ProductListProps) {
  if (products.length === 0) {
    return <p>暂无商品</p>;
  }

  return (
    <ul>
      {products.map((product) => (
        <li key={product.id}>
          {product.name} - ¥{product.price}
        </li>
      ))}
    </ul>
  );
}

// src/components/ProductManager.tsx
import { useState } from "react";
import { ProductForm } from "./ProductForm";
import { ProductList } from "./ProductList";

interface Product {
  id: number;
  name: string;
  price: number;
}

export function ProductManager() {
  const [products, setProducts] = useState<Product[]>([]);
  const [nextId, setNextId] = useState(1);

  const handleAddProduct = (name: string, price: number) => {
    setProducts((prev) => [...prev, { id: nextId, name, price }]);
    setNextId((id) => id + 1);
  };

  return (
    <div>
      <h2>商品管理</h2>
      <ProductForm onSubmit={handleAddProduct} />
      <ProductList products={products} />
    </div>
  );
}