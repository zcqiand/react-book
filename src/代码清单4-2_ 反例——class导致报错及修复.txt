//  错误写法：在 JSX 中使用 class
function WrongStyle(): JSX.Element {
  return (
    <div class="card">
      <h2 class="title">标题</h2>
      <p style="color: red;">内容</p>
    </div>
  );
}

// 编译时报错：
// ❶ Warning: Invalid DOM property `class`. Did you mean `className`?
// ❷ Type string is not assignable to type CSSProperties（CSS样式对象类型） for style