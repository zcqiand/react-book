function Greeting({ name }: { name: string }): JSX.Element {
  return <h1>你好，{name}！</h1>;
}

// 使用组件：<Greeting name="小明" />
// 渲染结果：<h1>你好，小明！</h1>