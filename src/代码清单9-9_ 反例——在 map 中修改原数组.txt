// 反例：不要这样做
function BadMapMutate() {
  const items = [{ id: '1', name: 'A' }, { id: '2', name: 'B' }];

  return (
    <ul>
      {items.map(item => {
        item.name = item.name.toUpperCase();  // ❶ 直接修改原数组
        return <li key={item.id}>{item.name}</li>;
      })}
    </ul>
  );
}