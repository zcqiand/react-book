// 正例：正确做法
function GoodMapImmutable() {
  const items = [{ id: '1', name: 'a' }, { id: '2', name: 'b' }];

  return (
    <ul>
      {items.map(item => (
        // 不修改原数组，返回新值
        <li key={item.id}>{item.name.toUpperCase()}</li>
      ))}
    </ul>
  );
}