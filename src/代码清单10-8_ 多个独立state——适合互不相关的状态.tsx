// src/components/LoginForm.tsx
import { useState } from 'react';

function LoginForm() {
  // 三个独立的原始类型状态
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  async function handleSubmit() {
    setIsLoading(true);
    try {
      await login(username, password);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div>
      <input
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="用户名"
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="密码"
      />
      <button onClick={handleSubmit} disabled={isLoading}>
        {isLoading ? '登录中...' : '登录'}
      </button>
    </div>
  );
}

export default LoginForm;