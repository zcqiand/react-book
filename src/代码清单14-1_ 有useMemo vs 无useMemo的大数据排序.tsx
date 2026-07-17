import { useState, useMemo } from 'react';

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
}

// 模拟一个昂贵计算：生成 10000 条产品数据
function generateProducts(): Product[] {
  const categories = ['电子产品', '服装', '食品', '家居', '运动'];
  return Array.from({ length: 10000 }, (_, i) => ({
    id: i + 1,
    name: `产品${i + 1}`,
    price: Math.floor(Math.random() * 1000) + 10,
    category: categories[Math.floor(Math.random() * categories.length)],
  }));
}

function ProductTable({ products, sortField, sortOrder }: ProductTableProps) {
  // ❶ 没有 useMemo：每次渲染都重新排序
  const sortedWithoutMemo = [...products].sort((a, b) => {
    // 模拟排序的复杂计算
    return a[sortField] < b[sortField] ? (sortOrder === 'asc' ? -1 : 1) : (sortOrder === 'asc' ? 1 : -1);
  });

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-gray-300 px-4 py-2 text-left">名称</th>
            <th className="border border-gray-300 px-4 py-2 text-right">价格</th>
            <th className="border border-gray-300 px-4 py-2 text-left">分类</th>
          </tr>
        </thead>
        <tbody>
          {sortedWithoutMemo.slice(0, 20).map(product => (
            <tr key={product.id} className="hover:bg-gray-50">
              <td className="border border-gray-300 px-4 py-2">{product.name}</td>
              <td className="border border-gray-300 px-4 py-2 text-right">¥{product.price}</td>
              <td className="border border-gray-300 px-4 py-2">{product.category}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-sm text-gray-500 mt-2">显示前20条，共 {products.length} 条</p>
    </div>
  );
}

interface ProductTableProps {
  products: Product[];
  sortField: 'name' | 'price' | 'category';
  sortOrder: 'asc' | 'desc';
}

// 有 useMemo 的版本
function ProductTableWithMemo({ products, sortField, sortOrder }: ProductTableProps) {
  // ❷ 有 useMemo：依赖项不变时直接返回缓存结果
  const sortedWithMemo = useMemo(() => {
    console.log('执行排序计算...');
    return [...products].sort((a, b) => {
      return a[sortField] < b[sortField] ? (sortOrder === 'asc' ? -1 : 1) : (sortOrder === 'asc' ? 1 : -1);
    });
  }, [products, sortField, sortOrder]);

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-gray-300 px-4 py-2 text-left">名称</th>
            <th className="border border-gray-300 px-4 py-2 text-right">价格</th>
            <th className="border border-gray-300 px-4 py-2 text-left">分类</th>
          </tr>
        </thead>
        <tbody>
          {sortedWithMemo.slice(0, 20).map(product => (
            <tr key={product.id} className="hover:bg-gray-50">
              <td className="border border-gray-300 px-4 py-2">{product.name}</td>
              <td className="border border-gray-300 px-4 py-2 text-right">¥{product.price}</td>
              <td className="border border-gray-300 px-4 py-2">{product.category}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-sm text-gray-500 mt-2">显示前20条，共 {products.length} 条</p>
    </div>
  );
}

function App() {
  const [count, setCount] = useState(0);
  const [sortField, setSortField] = useState<'name' | 'price' | 'category'>('price');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  // products 只在首次渲染时生成，后续不再变化
  const products = useMemo(() => generateProducts(), []);

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">产品列表（{count}）</h1>
      {/* 这个按钮的点击只会改变 count，不改变 products */}
      <button
        onClick={() => setCount(c => c + 1)}
        className="mb-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        触发重渲染（当前：{count}）
      </button>

      {/* 排序控制 */}
      <div className="mb-4 flex gap-2">
        <button
          onClick={() => setSortField('price')}
          className={`px-3 py-1 rounded ${sortField === 'price' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
        >
          按价格排序
        </button>
        <button
          onClick={() => setSortField('name')}
          className={`px-3 py-1 rounded ${sortField === 'name' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
        >
          按名称排序
        </button>
        <button
          onClick={() => setSortOrder(o => o === 'asc' ? 'desc' : 'asc')}
          className="px-3 py-1 bg-gray-200 rounded"
        >
          切换升/降序
        </button>
      </div>

      {/* 使用有 useMemo 的版本 */}
      <ProductTableWithMemo products={products} sortField={sortField} sortOrder={sortOrder} />
    </div>
  );
}

export default App;