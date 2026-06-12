// src/lib/refreshToken.ts

import axios from 'axios';

// 注意：这里不能用封装后的 api 实例，因为 api 的响应拦截器
// 会在收到 401 时调用 handleTokenRefresh，形成循环调用。
// 刷新接口必须用一个不带拦截器的裸 Axios 实例直接请求后端。
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '/api';

let isRefreshing = false;
let failedQueue: Array<{
  resolve: (token: string) => void;
  reject: (error: unknown) => void;
}> = [];

function processQueue(error: unknown, token: string | null = null): void {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) {
      reject(error);
    } else {
      resolve(token!);
    }
  });
  failedQueue = [];
}

export async function handleTokenRefresh(): Promise<string> {
  if (isRefreshing) {
    return new Promise<string>((resolve, reject) => {
      failedQueue.push({ resolve, reject });
    });
  }

  isRefreshing = true;

  try {
    const refreshToken = localStorage.getItem('refresh_token');
    if (!refreshToken) {
      throw new Error('No refresh token');
    }

    const response = await axios.post<{ accessToken: string }>(
      `${API_BASE_URL}/auth/refresh`,
      { refreshToken }
    );

    const newToken = response.data.accessToken;
    localStorage.setItem('access_token', newToken);

    processQueue(null, newToken);
    return newToken;
  } catch (error) {
    processQueue(error);
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    window.location.href = '/login';
    throw error;
  } finally {
    isRefreshing = false;
  }
}