// ❶ 顶层组件持有 theme 数据
function App() {
  const theme = { primaryColor: '#4A90D9', textColor: '#333' };

  return (
    <div>
      <h1>我的应用</h1>
      {/* theme 传给中间层 Dashboard */}
      <Dashboard theme={theme} />
    </div>
  );
}

// ❷ 中间层组件不用 theme，但必须接收并继续往下传
function Dashboard({ theme }: { theme: { primaryColor: string; textColor: string } }) {
  return (
    <div>
      <h2>仪表盘</h2>
      {/* theme 继续传给底层组件 ThemeButton */}
      <ThemeButton theme={theme} />
    </div>
  );
}

// ❸ 底层组件才是 theme 的真正消费者
function ThemeButton({ theme }: { theme: { primaryColor: string; textColor: string } }) {
  return (
    <button style={{ backgroundColor: theme.primaryColor, color: theme.textColor }}>
      主题按钮
    </button>
  );
}