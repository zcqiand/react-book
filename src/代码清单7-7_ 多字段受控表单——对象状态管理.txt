// src/components/RegistrationForm.tsx
import { useState } from 'react';

interface FormData {
  username: string;
  email: string;
  password: string;
}

function RegistrationForm() {
  // ❶ 用对象管理多个字段的状态
  const [formData, setFormData] = useState<FormData>({
    username: '',
    email: '',
    password: '',
  });

  // ❷ 统一的 change 处理函数，通过 name 属性区分字段
  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,   // ❸ 计算属性名动态更新对应字段
    }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log('提交的数据：', formData);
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
      </div>
      <div>
        <label>邮箱</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />
      </div>
      <div>
        <label>密码</label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
        />
      </div>
      <button type="submit">注册</button>
    </form>
  );
}

export default RegistrationForm;