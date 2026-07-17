// src/components/ProtectedRoute.tsx
// 路由守卫：在路由级别拦截未授权访问
// 未登录用户被重定向到 /login，已登录用户正常渲染子组件

import { Navigate, useLocation } from 'react-router';
import { useAuth } from '../hooks/useAuth';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    // Navigate 组件渲染时自动跳转到指定路径
    // state 保存当前路径，登录成功后可以跳回原页面
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  return <>{children}</>;
}
export default ProtectedRoute;