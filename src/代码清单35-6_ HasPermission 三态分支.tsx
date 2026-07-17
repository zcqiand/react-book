type Props = { code: string; children: ReactNode; fallback?: ReactNode }
export const HasPermission = ({ code, children, fallback = null }: Props) => {
  const { user, permissions } = useAuthStore()
  if (!user) return <Navigate to="/login" replace />            // 未登录：踢回登录
  if (!permissions?.includes(code)) return <>{fallback}</>     // 登录但无权限：fallback
  return <>{children}</>                                        // 登录且有权限：原样渲染
}
export const usePermission = (code: string) => {
  const { permissions } = useAuthStore()
  return Boolean(permissions?.includes(code))                  // Hook 版本给逻辑复用
}