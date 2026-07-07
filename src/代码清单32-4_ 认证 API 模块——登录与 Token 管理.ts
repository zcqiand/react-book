// src/api/auth.ts

import api from '../lib/api';

interface LoginRequest {
  username: string;
  password: string;
}

interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

interface UserInfo {
  id: number;
  username: string;
  email: string;
  role: 'admin' | 'editor' | 'viewer';
}

const TOKEN_KEY = 'access_token';
const REFRESH_TOKEN_KEY = 'refresh_token';

export function setTokens(access: string, refresh: string): void {
  //  安全提示：localStorage 可被同源 JS 读取，存在 XSS 攻击面。
  // 企业级推荐：使用 httpOnly + Secure + SameSite=Strict Cookie
  // 由后端 Set-Cookie 自动管理，前端无需手动存储。
  // 本书示例用 localStorage 是为了演示完整流程，**生产环境强烈建议改用 httpOnly Cookie**。
  localStorage.setItem(TOKEN_KEY, access);
  localStorage.setItem(REFRESH_TOKEN_KEY, refresh);
}

export function getAccessToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function clearTokens(): void {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
}

export function isAuthenticated(): boolean {
  return !!getAccessToken();
}

export async function login(credentials: LoginRequest): Promise<UserInfo> {
  const response = await api.post<LoginResponse>('/auth/login', credentials);
  const { accessToken, refreshToken } = response.data;

  setTokens(accessToken, refreshToken);

  const userResponse = await api.get<UserInfo>('/auth/me');
  return userResponse.data;
}

export async function logout(): Promise<void> {
  try {
    await api.post('/auth/logout');
  } finally {
    clearTokens();
  }
}

export async function getCurrentUser(): Promise<UserInfo> {
  const response = await api.get<UserInfo>('/auth/me');
  return response.data;
}