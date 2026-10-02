// 集中读取 import.meta.env.VITE_* 配置 + 默认值。
//
// ADR-0014 — 完全镜像 saas-identity-platform-nextjs：
//   后端塌缩到单 URL + 显示标签。删除 4 槽位 backendBaseUrls +
//   defaultBackend。saas-base-url 保留（lab → saas SSO 跳板仍需独立 env）。

export const env = {
  devPort: Number(readEnv("VITE_DEV_PORT", "5202")) || 5202,

  // === 后端（ADR-0014：单 URL；msw 剔除后默认真 nextjs）===
  apiBaseUrl: readEnv("VITE_API_BASE_URL", "http://localhost:5201"),
  apiMode: readEnv("VITE_API_MODE", "nextjs"),

  // === saas（SSO 跳板仍需独立 env）===
  saasBaseUrl: readEnv("VITE_SAAS_BASE_URL", "http://localhost:5101"),
} as const;

function readEnv(key: string, fallback: string): string {
  try {
    const v = (import.meta.env as Record<string, string | undefined>)[key];
    if (v === undefined) return fallback;
    return v;
  } catch {
    return fallback;
  }
}