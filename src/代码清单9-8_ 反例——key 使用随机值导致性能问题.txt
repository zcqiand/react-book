// 反例：不要这样做
function BadKeyExample() {
  const items = ['A', 'B', 'C'];

  return (
    <ul>
      {items.map(item => (
        //❶ 每次渲染 key 都不同，React 无法复用 DOM节点
        <li key={Math.random()}>{item}</li>
      ))}
    </ul>
 );
}