// src/router.ts（预告性示例）

import { createBrowserRouter } from 'react-router';
import UserListPage from './pages/UserListPage';

async function usersLoader() {
  const response = await fetch('/api/users');
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  return response.json();
}

export const router = createBrowserRouter([
  {
    path: '/users',
    element: <UserListPage />,
    loader: usersLoader, // 路由匹配后、组件渲染前执行
  },
]);