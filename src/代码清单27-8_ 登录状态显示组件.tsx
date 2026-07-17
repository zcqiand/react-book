// src/components/LoginStatus.tsx
interface LoginStatusProps {
  isLoggedIn: boolean;
  username?: string;
}

export function LoginStatus({ isLoggedIn, username }: LoginStatusProps) {
  if (isLoggedIn) {
    return <p>欢迎回来，{username}</p>;
  }
  return <button>请登录</button>;
}