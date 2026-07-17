// src/components/BadNav.tsx
// 反例：在 SPA 中使用原生 <a> 标签会导致整页刷新
// 正确做法：使用 React Router 的 <Link> 组件（见代码清单19-4）

function BadNav() {
  return (
    <nav>
      <a href="/">首页</a>
      <a href="/about">关于</a>
      <a href="/users">用户列表</a>
    </nav>
  );
}

export default BadNav;