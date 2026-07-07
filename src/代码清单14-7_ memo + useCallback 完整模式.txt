import { useState, memo, useCallback } from 'react';

// ❶ 子组件使用 React.memo
const ListItem = memo(function ListItem({
  item,
  onRemove
}: {
  item: { id: number; text: string };
  onRemove: (id: number) => void;
}) {
  console.log(`ListItem ${item.id} 渲染了`);
  return (
    <li className="flex justify-between items-center p-2 border-b">
      <span>{item.text}</span>
      <button
        onClick={() => onRemove(item.id)}
        className="text-red-500 hover:text-red-700"
      >
        删除
      </button>
    </li>
  );
});

// ❷ 父组件使用 useCallback 稳定回调引用
function TodoList() {
  const [items, setItems] = useState([
    { id: 1, text: '学习 React' },
    { id: 2, text: '写项目练习' },
    { id: 3, text: '阅读官方文档' },
  ]);
  const [filter, setFilter] = useState('');

  //  稳定的回调引用，items 不变时不会重新创建
  const handleRemove = useCallback((id: number) => {
    setItems(prev => prev.filter(item => item.id !== id));
  }, []);

  //  filter 变化时重新创建，但 items 不变时不会影响 ListItem
  const filteredItems = useMemo(
    () => items.filter(item => item.text.includes(filter)),
    [items, filter]
  );

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">待办列表</h1>
      <input
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        placeholder="筛选待办"
        className="mb-4 border border-gray-300 rounded px-3 py-2 w-full"
      />
      <ul className="border rounded divide-y">
        {filteredItems.map(item => (
          //  稳定的 onRemove 引用，避免 ListItem 不必要的重渲染
          <ListItem key={item.id} item={item} onRemove={handleRemove} />
        ))}
      </ul>
      {filteredItems.length === 0 && (
        <p className="text-gray-500 mt-4 text-center">没有匹配的待办</p>
      )}
    </div>
  );
}

export default TodoList;