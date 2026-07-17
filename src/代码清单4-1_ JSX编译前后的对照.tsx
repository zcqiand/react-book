// 你写的 JSX
const element = <h1 className="title">Hello React</h1>;

// 编译后的 JavaScript（传统转换方式的输出）
const element = React.createElement(
  "h1",                          // 标签名
  { className: "title" },        // 属性对象
  "Hello React"                  // 子内容
);