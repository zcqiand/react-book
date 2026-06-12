// src/components/LoginForm.tsx
// useNavigate：在事件处理函数中通过代码控制页面跳转
// 适用场景：表单提交后跳转、登录后重定向、操作完成后返回上一页

import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router';

function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    // 模拟登录验证
    if (email && password) {
      // 登录成功，跳转到首页
      navigate('/');
      // 跳转并替换历史记录（用户不能点"后退"回到登录页）
      // navigate('/', { replace: true });
      // 跳转到上一页（适合"登录后返回原页面"的场景）
      // navigate(-1);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="email">邮箱</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.currentTarget.value)}
        />
      </div>
      <div>
        <label htmlFor="password">密码</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.currentTarget.value)}
        />
      </div>
      <button type="submit">登录</button>
    </form>
  );
}

export default LoginForm;