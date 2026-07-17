//  正确写法：className + style 对象
function RightStyle(): JSX.Element {
  return (
    <div className="card">
      <h2 className="title">标题</h2>
      <p style={{ color: "red" }}>内容</p>
    </div>
  );
}