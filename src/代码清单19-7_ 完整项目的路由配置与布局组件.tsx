// src/router.ts
// 路由配置集中管理，与入口文件分离

import { createBrowserRouter } from 'react-router';
import RootLayout from './components/RootLayout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import UsersPage from './pages/UsersPage';
import UserDetail from './pages/UserDetail';
import LoginForm from './components/LoginForm';

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'users', element: <UsersPage /> },
      { path: 'users/:id', element: <UserDetail /> },
      { path: 'login', element: <LoginForm /> },
    ],
  },
]);

export default router;

// src/components/RootLayout.tsx
// 布局组件：导航栏 + 内容区域
// Outlet 是子路由的渲染占位符，React Router 会把匹配的子组件渲染在这里

import { Outlet } from 'react-router';
import Nav from './Nav';

function RootLayout() {
  return (
    <div>
      <Nav />
      <Outlet />
    </div>
  );
}

export default RootLayout;

// src/main.tsx
// 入口文件：挂载路由

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router/dom';
import router from './router';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);