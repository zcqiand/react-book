// src/router.ts
// 整合：嵌套布局 + 路由守卫 + 懒加载 + 动态路由 + 404

import { lazy, Suspense } from 'react';
import { createBrowserRouter } from 'react-router';
import RootLayout from './components/RootLayout';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardLayout from './components/DashboardLayout';

const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const DashboardHome = lazy(() => import('./pages/DashboardHome'));
const DashboardUsers = lazy(() => import('./pages/DashboardUsers'));
const UserDetail = lazy(() => import('./pages/UserDetail'));
const DashboardSettings = lazy(() => import('./pages/DashboardSettings'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function Loading() {
  return <div style={{ padding: '2rem', textAlign: 'center' }}>加载中...</div>;
}

function LazyPage({ Component }: { Component: React.LazyExoticComponent<React.ComponentType> }) {
  return (
    <Suspense fallback={<Loading />}>
      <Component />
    </Suspense>
  );
}

const router = createBrowserRouter([
  // 公开路由：不需要登录
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <LazyPage Component={HomePage} /> },
      { path: 'about', element: <LazyPage Component={AboutPage} /> },
      { path: 'login', element: <LazyPage Component={LoginPage} /> },
      { path: '*', element: <LazyPage Component={NotFoundPage} /> },
    ],
  },
  // 受保护路由：需要登录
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
      { path: 'users/:id', element: <LazyPage Component={UserDetail} /> },
      { path: 'settings', element: <LazyPage Component={DashboardSettings} /> },
    ],
  },
]);

export default router;