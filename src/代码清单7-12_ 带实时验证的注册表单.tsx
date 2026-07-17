// src/components/ValidatedRegistrationForm.tsx
import { useState } from 'react';
import { validateUsername, validateEmail, validatePassword } from '../utils/validation';

interface FormData {
  username: string;
  email: string;
  password: string;
}

interface FormErrors {
  username: string;
  email: string;
  password: string;
}

function ValidatedRegistrationForm() {
  const [formData, setFormData] = useState<FormData>({
    username: '',
    email: '',
    password: '',
  });

  // ❶ 独立的错误状态，分别跟踪每个字段的错误信息
  const [errors, setErrors] = useState<FormErrors>({
    username: '',
    email: '',
    password: '',
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));

    // ❷ 实时验证：每次输入都检查对应字段
    if (name === 'username') {
      setErrors(prev => ({ ...prev, username: validateUsername(value) }));
    } else if (name === 'email') {
      setErrors(prev => ({ ...prev, email: validateEmail(value) }));
    } else if (name === 'password') {
      setErrors(prev => ({ ...prev, password: validatePassword(value) }));
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // ❸ 提交前再次验证所有字段
    const usernameError = validateUsername(formData.username);
    const emailError = validateEmail(formData.email);
    const passwordError = validatePassword(formData.password);

    const newErrors: FormErrors = {
      username: usernameError,
      email: emailError,
      password: passwordError,
    };

    setErrors(newErrors);

    // ❹ 只有所有字段都通过验证才提交
    if (!usernameError && !emailError && !passwordError) {
      console.log('提交的数据：', formData);
      alert('注册成功！');
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>用户名</label>
        <input
          type="text"
          name="username"
          value={formData.username}
          onChange={handleChange}
        />
        {/* ❺ 有错误时显示错误提示 */}
        {errors.username && <span style={{ color: 'red' }}>{errors.username}</span>}
      </div>
      <div>
        <label>邮箱</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && <span style={{ color: 'red' }}>{errors.email}</span>}
      </div>
      <div>
        <label>密码</label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
        />
        {errors.password && <span style={{ color: 'red' }}>{errors.password}</span>}
      </div>
      <button type="submit">注册</button>
    </form>
  );
}

export default ValidatedRegistrationForm;