function DataProcessor() {
  const [data, setData] = useState<Data[]>([]);

  //  过度优化：这个函数没有传递给任何使用 memo 的子组件
  const processData = useCallback((transformer: (d: Data) => Data) => {
    return data.map(transformer);
  }, [data]);

  //  过度优化：简单的事件处理不需要 useCallback
  const handleRefresh = useCallback(() => {
    console.log('Refreshing data...');
  }, []);

  //  过度优化：这个函数没有作为 Props 传递
  const calculateStats = useCallback(() => {
    return {
      count: data.length,
      average: data.reduce((sum, d) => sum + d.value, 0) / data.length,
    };
  }, [data]);

  // 直接使用，不用 useCallback
  function handleClear() {
    setData([]);
  }

  return (
    <div>
      <button onClick={handleClear}>清空数据</button>
      {/* 函数直接使用，没有传递给 memo 包装的组件 */}
    </div>
  );
}