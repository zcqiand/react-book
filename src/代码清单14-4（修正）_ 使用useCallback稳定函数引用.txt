import { useState, memo, useCallback } from 'react';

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

function App() {
  const [count, setCount] = useState(0);
  const [title, setTitle] = useState('我的计数器');

  //  使用 useCallback：count 不变时，handleIncrement 引用保持不变
  const handleIncrement = useCallback(() => {
    setCount(c => c + 1);
  }, []); // 依赖数组为空，说明这个函数不需要任何动态依赖

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">{title}</h1>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="mb-4 border border-gray-300 rounded px-2 py-1"
        placeholder="修改标题"
      />
      <CounterButton count={count} onIncrement={handleIncrement} />
    </div>
  );
}

export default App;