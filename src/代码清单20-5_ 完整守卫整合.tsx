// src/router.ts
// 将 ProtectedRoute 包裹在需要权限的路由外层
// 未登录用户访问 /dashboard 下任何页面都会被重定向到 /login

import { createBrowserRouter } from 'react-router';
import RootLayout from './components/RootLayout';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import DashboardLayout from './components/DashboardLayout';
import DashboardHome from './pages/DashboardHome';
import DashboardUsers from './pages/DashboardUsers';
import DashboardSettings from './pages/DashboardSettings';
import NotFoundPage from './pages/NotFoundPage';
import ProtectedRoute from './components/ProtectedRoute';

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'login', element: <LoginPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
  {
    path: '/dashboard',
    // DashboardLayout 是纯布局组件，不需要权限检查
    // ProtectedRoute 包裹整个 children，所有子路由都被保护
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <DashboardHome /> },
      { path: 'users', element: <DashboardUsers /> },
      { path: 'settings', element: <DashboardSettings /> },
    ],
  },
]);

export default router;