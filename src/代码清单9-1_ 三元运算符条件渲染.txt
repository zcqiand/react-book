// src/components/AuthStatus.tsx
interface AuthStatusProps {
  isLoggedIn: boolean;
  username: string;
}

function AuthStatus({ isLoggedIn, username }: AuthStatusProps) {
  return (
    <div>
      {isLoggedIn ? (
        <div className="user-info">
          <span>欢迎回来，{username}</span>
          <button>退出登录</button>
        </div>
      ) : (
        <div className="login-prompt">
          <span>请先登录</span>
          <button>去登录</button>
        </div>
      )}
    </div>
  );
}

export default AuthStatus;