// 在 api.ts 的响应拦截器中替换 401 分支

if (status === 401) {
  const originalRequest = error.config;
  if (!originalRequest) {
    return Promise.reject(new Error('登录已过期'));
  }

  try {
    const newToken = await handleTokenRefresh();
    originalRequest.headers.Authorization = `Bearer ${newToken}`;
    return api(originalRequest);
  } catch {
    return Promise.reject(new Error('登录已过期，请重新登录'));
  }
}