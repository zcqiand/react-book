// src/components/BadRegistrationForm.tsx
// 反例：每个字段用独立的 useState，字段越多状态越难管理
// 问题：验证逻辑散落各处、无法批量校验、handleSubmit 需要拼凑所有值

import { useState, type FormEvent } from 'react';

function BadRegistrationForm() {
  // 每个字段一个 useState，4 个字段就有 8 个状态声明
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // 验证错误也各自独立管理，无法统一清空或批量检查
  const [usernameError, setUsernameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmError, setConfirmError] = useState('');

  // 验证逻辑散落在各个 onChange 里，无法复用
  const handleUsernameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.currentTarget.value;
    setUsername(value);
    setUsernameError(value.length < 3 ? '用户名至少3个字符' : '');
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.currentTarget.value;
    setEmail(value);
    setEmailError(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? '' : '邮箱格式不正确');
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.currentTarget.value;
    setPassword(value);
    setPasswordError(value.length < 6 ? '密码至少6个字符' : '');
    // 密码变了还要重新校验确认密码——联动逻辑手动维护
    setConfirmError(confirmPassword && value !== confirmPassword ? '两次密码不一致' : '');
  };

  const handleConfirmChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.currentTarget.value;
    setConfirmPassword(value);
    setConfirmError(value !== password ? '两次密码不一致' : '');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // 提交时还要逐字段再检查一遍——容易遗漏
    if (username.length < 3) { setUsernameError('用户名至少3个字符'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setEmailError('邮箱格式不正确'); return; }
    if (password.length < 6) { setPasswordError('密码至少6个字符'); return; }
    if (password !== confirmPassword) { setConfirmError('两次密码不一致'); return; }

    console.log({ username, email, password });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>用户名</label>
        <input value={username} onChange={handleUsernameChange} />
        {usernameError && <span>{usernameError}</span>}
      </div>
      <div>
        <label>邮箱</label>
        <input value={email} onChange={handleEmailChange} />
        {emailError && <span>{emailError}</span>}
      </div>
      <div>
        <label>密码</label>
        <input type="password" value={password} onChange={handlePasswordChange} />
        {passwordError && <span>{passwordError}</span>}
      </div>
      <div>
        <label>确认密码</label>
        <input type="password" value={confirmPassword} onChange={handleConfirmChange} />
        {confirmError && <span>{confirmError}</span>}
      </div>
      <button type="submit">注册</button>
    </form>
  );
}

export default BadRegistrationForm;