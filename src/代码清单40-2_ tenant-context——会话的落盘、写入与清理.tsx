// ……（省略：头注释与 import 区，见仓库原文 1-50 行）……

const STORAGE_KEY = "saas.tenant";

// ……（省略：PersistedSession 接口、emptySession 与 loadSession，见仓库原文 54-90 行）……

function saveSession(s: PersistedSession): void {
  if (typeof window === "undefined") return;
  if (!s.accessToken || !s.user) {
    window.localStorage.removeItem(STORAGE_KEY);
    return;
  }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
}

// ……（省略：TenantProvider 声明与 persist，见仓库原文 101-109 行）……

  const login = useCallback<TenantContextValue["login"]>(
    (payload) => {
      const next: PersistedSession = {
        currentTenantId: payload.currentTenantId,
        tenantCode: payload.tenantCode ?? null,
        accessToken: payload.accessToken,
        refreshToken: payload.refreshToken,
        user: {
          id: payload.userId,
          username: payload.username,
          email: payload.email,
        },
      };
      persist(next);
    },
    [persist],
  );

  const logout = useCallback(async () => {
    // 调 /auth/logout（best-effort；非 msw 模式下后端可能没实现，吞错）
    const token = session.accessToken;
    if (token) {
      try {
        // 动态 import 避免在测试 setup 时拉起整个 http-client
        const { apiRequest } = await import("@/api/http-client");
        await apiRequest("/api/v1/auth/logout", { method: "POST" }, token);
      } catch {
        // best-effort
      }
    }
    persist(emptySession());
  }, [persist, session.accessToken]);