import { useState, memo } from 'react';

// ❶ 子组件使用 memo 包装——当 Props 没变化时跳过重渲染
const CounterButton = memo(function CounterButton({
  count,
  onIncrement
}: {
  count: number;
  onIncrement: () => void;
}) {
  console.log('CounterButton 渲染了');
  return (
    <button onClick={onIncrement} className="px-4 py-2 bg-green-500 text-white rounded">
      点击次数：{count}
    </button>
  );
});

// ❷ 父组件
function App() {
  const [count, setCount] = useState(0);
  const [title, setTitle] = useState('我的计数器');

  //  没有 useCallback：每次渲染都创建新函数
  const handleIncrement = () => {
    setCount(c => c + 1);
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">{title}</h1>
      {/* title 变化导致父组件重渲染 */}
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="mb-4 border border-gray-300 rounded px-2 py-1"
        placeholder="修改标题"
      />
      {/* 每次父组件渲染，handleIncrement 都是新函数 */}
      {/* 导致 CounterButton 即使 count 没变化也会重渲染 */}
      <CounterButton count={count} onIncrement={handleIncrement} />
    </div>
  );
}

export default App;