// src/components/ProductManager.tsx
import { useState, useMemo, memo, useCallback } from 'react';

interface Product {
  id: number;
  name: string;
  price: number;
  category: '电子产品' | '服装' | '食品' | '家居';
}

// ❶ 使用 memo 包装子组件——只有 Props 真正变化时才重渲染
const ProductRow = memo(function ProductRow({
  product,
  onDelete
}: {
  product: Product;
  onDelete: (id: number) => void;
}) {
  console.log(`ProductRow ${product.id} 渲染`);
  return (
    <tr className="border-b hover:bg-gray-50">
      <td className="px-4 py-2">{product.name}</td>
      <td className="px-4 py-2 text-right">¥{product.price}</td>
      <td className="px-4 py-2">{product.category}</td>
      <td className="px-4 py-2">
        <button
          onClick={() => onDelete(product.id)}
          className="text-red-500 hover:text-red-700 text-sm"
        >
          删除
        </button>
      </td>
    </tr>
  );
});

// 生成初始产品数据
function createInitialProducts(): Product[] {
  return [
    { id: 1, name: 'iPhone 15', price: 7999, category: '电子产品' },
    { id: 2, name: 'MacBook Pro', price: 14999, category: '电子产品' },
    { id: 3, name: '运动T恤', price: 199, category: '服装' },
    { id: 4, name: '牛仔裤', price: 299, category: '服装' },
    { id: 5, name: '有机苹果', price: 25, category: '食品' },
    { id: 6, name: '进口牛排', price: 128, category: '食品' },
    { id: 7, name: '智能台灯', price: 159, category: '家居' },
    { id: 8, name: '人体工学椅', price: 899, category: '家居' },
  ];
}

export default function ProductManager() {
  const [products, setProducts] = useState<Product[]>(createInitialProducts);
  const [searchText, setSearchText] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('全部');
  const [sortField, setSortField] = useState<'name' | 'price' | 'category'>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [refreshCounter, setRefreshCounter] = useState(0); // 用于触发无关重渲染

  // ❷ useMemo：只依赖 products 的过滤和排序结果
  const processedProducts = useMemo(() => {
    console.log('执行过滤和排序计算...');
    let result = [...products];

    // 按名称搜索过滤
    if (searchText) {
      result = result.filter(p => p.name.includes(searchText));
    }

    // 按分类过滤
    if (categoryFilter !== '全部') {
      result = result.filter(p => p.category === categoryFilter);
    }

    // 排序
    result.sort((a, b) => {
      const aVal = a[sortField];
      const bVal = b[sortField];
      const order = sortOrder === 'asc' ? 1 : -1;
      return aVal < bVal ? -order : order;
    });

    return result;
  }, [products, searchText, categoryFilter, sortField, sortOrder]);

  // ❸ useCallback：稳定删除回调的引用
  const handleDelete = useCallback((id: number) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  }, []);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-4">产品管理</h1>
        <p className="text-gray-600">
          打开浏览器控制台，观察过滤/排序计算何时执行。点击无关按钮观察是否避免了不必要的重渲染。
        </p>
      </div>

      {/* 控制面板 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {/* 搜索框 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            搜索产品名称
          </label>
          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="输入产品名称..."
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
        </div>

        {/* 分类筛选 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            筛选分类
          </label>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-2"
          >
            <option value="全部">全部</option>
            <option value="电子产品">电子产品</option>
            <option value="服装">服装</option>
            <option value="食品">食品</option>
            <option value="家居">家居</option>
          </select>
        </div>
      </div>

      {/* 排序控制 */}
      <div className="flex gap-2 mb-6">
        <span className="text-sm font-medium text-gray-700 py-2">排序：</span>
        <button
          onClick={() => setSortField('name')}
          className={`px-3 py-1 rounded text-sm ${
            sortField === 'name' ? 'bg-blue-500 text-white' : 'bg-gray-200'
          }`}
        >
          按名称
        </button>
        <button
          onClick={() => setSortField('price')}
          className={`px-3 py-1 rounded text-sm ${
            sortField === 'price' ? 'bg-blue-500 text-white' : 'bg-gray-200'
          }`}
        >
          按价格
        </button>
        <button
          onClick={() => setSortOrder(o => o === 'asc' ? 'desc' : 'asc')}
          className="px-3 py-1 rounded text-sm bg-gray-200"
        >
          {sortOrder === 'asc' ? '升序 ↑' : '降序 ↓'}
        </button>

        {/* 无关状态按钮 */}
        <button
          onClick={() => setRefreshCounter(c => c + 1)}
          className="ml-4 px-3 py-1 rounded text-sm bg-gray-400 text-white hover:bg-gray-500"
        >
          无关操作（{refreshCounter}）
        </button>
      </div>

      {/* 产品表格 */}
      <div className="border rounded overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-3 text-left font-medium text-gray-700">名称</th>
              <th className="px-4 py-3 text-right font-medium text-gray-700">价格</th>
              <th className="px-4 py-3 text-left font-medium text-gray-700">分类</th>
              <th className="px-4 py-3 text-left font-medium text-gray-700">操作</th>
            </tr>
          </thead>
          <tbody>
            {processedProducts.map(product => (
              <ProductRow
                key={product.id}
                product={product}
                onDelete={handleDelete}
              />
            ))}
          </tbody>
        </table>
        {processedProducts.length === 0 && (
          <div className="p-8 text-center text-gray-500">
            没有找到匹配的产品
          </div>
        )}
      </div>

      <div className="mt-4 text-sm text-gray-500">
        共 {processedProducts.length} 个产品
      </div>
    </div>
  );
}