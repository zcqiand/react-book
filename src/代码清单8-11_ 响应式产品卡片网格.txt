// src/components/ProductGrid.tsx
interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
}

const products: Product[] = [
  { id: 1, name: '无线蓝牙耳机', price: 299, category: '数码' },
  { id: 2, name: '机械键盘', price: 599, category: '数码' },
  { id: 3, name: '人体工学鼠标', price: 199, category: '数码' },
  { id: 4, name: '便携显示器', price: 1299, category: '数码' },
  { id: 5, name: 'USB-C 扩展坞', price: 399, category: '配件' },
  { id: 6, name: '降噪耳塞', price: 99, category: '配件' },
];

function ProductCard({ product }: { product: Product }) {
  return (
    <div className="rounded-xl bg-white dark:bg-slate-800 p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="h-32 w-full rounded-lg bg-gray-100 dark:bg-slate-700 mb-4 flex items-center justify-center">
        <span className="text-gray-400 dark:text-gray-500 text-sm">产品图片</span>
      </div>
      <span className="text-xs font-medium text-blue-600 dark:text-blue-400 uppercase tracking-wide">
        {product.category}
      </span>
      <h3 className="mt-2 text-base font-semibold text-gray-900 dark:text-white">
        {product.name}
      </h3>
      <p className="mt-1 text-xl font-bold text-gray-900 dark:text-white">
        ¥{product.price}
      </p>
    </div>
  );
}

function ProductGrid() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        热门产品
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default ProductGrid;