export interface RequireAuthOptions {
  /** 该路由要求的 permission 列表（空数组 = 只要登录） */
  permissions?: string[];
}

export function useRequireAuth(options: RequireAuthOptions = {}): {
  allowed: boolean;
  checking: boolean;
} {
  const { state } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const required = options.permissions ?? [];

  useEffect(() => {
    if (state.kind === "idle") return; // hydrate 中，先不动
    if (state.kind === "anonymous") {
      navigate(`/login?from=${encodeURIComponent(location.pathname)}`, { replace: true });
      return;
    }
    if (state.kind === "awaiting_tenant") {
      navigate("/login", { replace: true });
      return;
    }
    const missing = required.filter((p) => !state.value.permissions.includes(p));
    if (missing.length > 0) {
      navigate("/403", { replace: true });
    }
  }, [state.kind]);

  if (state.kind === "authenticated") {
    const allowed = required.every((p) => state.value.permissions.includes(p));
    return { allowed, checking: false };
  }
  return { allowed: false, checking: state.kind === "idle" };
}