// src/components/DashboardLayout.tsx
// 布局组件：所有后台页面共享的导航栏 + 侧边栏 + 内容区
// <Outlet /> 是子路由的渲染占位符，React Router 根据 URL 自动注入匹配的子组件

import { Outlet, NavLink } from 'react-router';

function DashboardLayout() {
  return (
    <div>
      <nav style={{ padding: '0.5rem 1rem', borderBottom: '1px solid #ccc' }}>
        <strong>后台管理系统</strong>
      </nav>
      <div style={{ display: 'flex' }}>
        <aside style={{ width: '200px', borderRight: '1px solid #ccc', padding: '1rem' }}>
          <NavLink to="/dashboard" end style={({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal' })}>
            仪表盘
          </NavLink>
          <br />
          <NavLink to="/dashboard/users" style={({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal' })}>
            用户管理
          </NavLink>
          <br />
          <NavLink to="/dashboard/settings" style={({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal' })}>
            设置
          </NavLink>
        </aside>
        <main style={{ flex: 1, padding: '1rem' }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
export default DashboardLayout;

// 路由配置（节选，完整配置见代码清单 20-7）
// children 数组定义子路由，path 不以 / 开头，React Router 自动拼接父路径

import { createBrowserRouter } from 'react-router';
import DashboardLayout from './components/DashboardLayout';
import DashboardHome from './pages/DashboardHome';
import DashboardUsers from './pages/DashboardUsers';
import DashboardSettings from './pages/DashboardSettings';

const router = createBrowserRouter([
  {
    path: '/dashboard',
    element: <DashboardLayout />,
    children: [
      { index: true, element: <DashboardHome /> },
      { path: 'users', element: <DashboardUsers /> },
      { path: 'settings', element: <DashboardSettings /> },
    ],
  },
]);