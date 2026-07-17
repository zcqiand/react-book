// 我们现在需要一份"未登录访问任何子路由都跳 /login、登录后能看到 Layout 与子页 Outlet"的路由表，
// 先让骨架跑通，每个 fn_id 对应一个 page placeholder。

import { createBrowserRouter, Navigate } from 'react-router';
import { Layout } from './Layout';
import { RequireAuth } from './requireAuth';
import { Login } from '@/features/auth/Login';
import { OrgInfoForm } from '@/features/org/OrgInfoForm';
import { RoleList } from '@/features/roles/RoleList';
import { UserList } from '@/features/users/UserList';
import { ContractList } from '@/features/contracts/ContractList';
import { ReceiptList } from '@/features/receipts/ReceiptList';
import { ReportCategoryList } from '@/features/categories/ReportCategoryList';
import { SummaryPage } from '@/features/summary/SummaryPage';

export const router = createBrowserRouter([
  { path: '/login', element: <Login /> },
  {
    path: '/',
    element: <RequireAuth><Layout /></RequireAuth>,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: 'dashboard', element: <SummaryPage /> },
      { path: 'org',       element: <OrgInfoForm /> },
      { path: 'roles',     element: <RoleList /> },
      { path: 'users',     element: <UserList /> },
      { path: 'contracts', element: <ContractList /> },
      { path: 'receipts',  element: <ReceiptList /> },
      { path: 'categories',element: <ReportCategoryList /> },
    ],
  },
  { path: '*', element: <Navigate to="/" replace /> },
]);