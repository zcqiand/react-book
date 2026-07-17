const ProtectedRoute = ({ children, roles }: Props) => {
  const { user } = useAuthStore()
  if (!user) return <Navigate to="/login" replace />
  if (roles && !roles.includes(user.role)) return <Navigate to="/403" replace />
  return children
}
const router = createBrowserRouter([
  { path: '/login', element: <Login /> },
  { path: '/', element: <ProtectedRoute><Layout /></ProtectedRoute>,
    children: [
      { path: 'roles', element: <ProtectedRoute roles={['admin']}><RoleList /></ProtectedRoute> },
      { path: 'users', element: <ProtectedRoute roles={['admin']}><UserList /></ProtectedRoute> },
    ],
  },
])