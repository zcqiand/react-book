// src/components/RegistrationForm.tsx
// 正例：用一个 state 对象管理所有字段值，验证逻辑集中在一个纯函数里
// 优势：字段再多只需一个 handleChange，验证规则集中维护，提交时一次校验

import { useState, type FormEvent, type ChangeEvent } from 'react';

// 类型定义：表单值的结构
interface FormValues {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}

// 类型定义：验证错误——每个字段对应一条错误信息，没有错误则不出现在对象中
type FormErrors = Partial<Record<keyof FormValues, string>>;

// 集中的验证函数：纯函数，输入值，输出错误映射
function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.username.length < 3) {
    errors.username = '用户名至少3个字符';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = '邮箱格式不正确';
  }

  if (values.password.length < 6) {
    errors.password = '密码至少6个字符';
  } else if (!/(?=.*[A-Z])(?=.*\d)/.test(values.password)) {
    errors.password = '密码必须包含至少一个大写字母和一个数字';
  }

  if (values.password !== values.confirmPassword) {
    errors.confirmPassword = '两次密码不一致';
  }

  return errors;
}

function RegistrationForm() {
  // 一个 state 管理所有字段
  const [formData, setFormData] = useState<FormValues>({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});

  // 通用的 handleChange：通过 input 的 name 属性自动映射字段
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.currentTarget;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // 输入时清除该字段的错误提示
    setErrors((prev) => {
      const next = { ...prev };
      delete next[name as keyof FormValues];
      return next;
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      console.log('提交数据:', formData);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="username">用户名</label>
        <input
          id="username"
          name="username"
          value={formData.username}
          onChange={handleChange}
        />
        {errors.username && <span role="alert">{errors.username}</span>}
      </div>
      <div>
        <label htmlFor="email">邮箱</label>
        <input
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && <span role="alert">{errors.email}</span>}
      </div>
      <div>
        <label htmlFor="password">密码</label>
        <input
          id="password"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
        />
        {errors.password && <span role="alert">{errors.password}</span>}
      </div>
      <div>
        <label htmlFor="confirmPassword">确认密码</label>
        <input
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          value={formData.confirmPassword}
          onChange={handleChange}
        />
        {errors.confirmPassword && <span role="alert">{errors.confirmPassword}</span>}
      </div>
      <button type="submit">注册</button>
    </form>
  );
}

export default RegistrationForm;