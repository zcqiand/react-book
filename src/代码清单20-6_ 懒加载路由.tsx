// src/router.ts
// React.lazy 实现路由级代码分割，每个页面单独打包
// Suspense 在代码加载期间显示 loading 占位符

import { lazy, Suspense } from 'react';
import { createBrowserRouter } from 'react-router';
import RootLayout from './components/RootLayout';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardLayout from './components/DashboardLayout';

// React.lazy 接收一个返回 import() 的函数
// 每个页面会被 Vite 打包成独立的 chunk 文件
const HomePage = lazy(() => import('./pages/HomePage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const DashboardHome = lazy(() => import('./pages/DashboardHome'));
const DashboardUsers = lazy(() => import('./pages/DashboardUsers'));
const DashboardSettings = lazy(() => import('./pages/DashboardSettings'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

// loading 占位符，在 chunk 下载完成前显示
function Loading() {
  return <div style={{ padding: '2rem', textAlign: 'center' }}>加载中...</div>;
}

// 用 Suspense 包裹懒加载组件
function LazyPage({ Component }: { Component: React.LazyExoticComponent<React.ComponentType> }) {
  return (
    <Suspense fallback={<Loading />}>
      <Component />
    </Suspense>
  );
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <LazyPage Component={HomePage} /> },
      { path: 'login', element: <LazyPage Component={LoginPage} /> },
      { path: '*', element: <LazyPage Component={NotFoundPage} /> },
    ],
  },
  {
    path: '/dashboard',
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <LazyPage Component={DashboardHome} /> },
      { path: 'users', element: <LazyPage Component={DashboardUsers} /> },
      { path: 'settings', element: <LazyPage Component={DashboardSettings} /> },
    ],
  },
]);

export default router;