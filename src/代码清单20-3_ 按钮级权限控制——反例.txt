// src/components/DashboardNav.tsx（反例）
// 问题：只隐藏了入口按钮，没有在路由级别拦截
// 用户直接在地址栏输入 /dashboard 就能访问

function DashboardNav({ user }: { user: { name: string } | null }) {
  return (
    <nav>
      <NavLink to="/">首页</NavLink>
      {/* 只在用户已登录时显示「后台」入口 */}
      {user && <NavLink to="/dashboard">后台管理</NavLink>}
    </nav>
  );
}