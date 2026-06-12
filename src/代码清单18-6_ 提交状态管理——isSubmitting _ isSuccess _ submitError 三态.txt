// src/components/SubmitAwareForm.tsx
// 提交状态三态模型：提交中 / 提交成功 / 提交失败
// 与 useFetch 的三态（loading / data / error）是同一种模式

import { useState, type FormEvent } from 'react';
import useForm from '../hooks/useForm';

interface LoginForm {
  email: string;
  password: string;
}

// 模拟异步 API 请求
async function mockLogin(_data: LoginForm): Promise<{ token: string }> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() > 0.5) {
        resolve({ token: 'fake-jwt-token-xyz' });
      } else {
        reject(new Error('邮箱或密码错误，请重试'));
      }
    }, 1500);
  });
}

function SubmitAwareForm() {
  const { values, errors, touched, handleChange, handleBlur, handleSubmit } =
    useForm<LoginForm>({
      initialValues: { email: '', password: '' },
      validate: (v) => {
        const e: Partial<Record<keyof LoginForm, string>> = {};
        if (!v.email) e.email = '请输入邮箱';
        if (!v.password) e.password = '请输入密码';
        return e;
      },
    });

  // 提交三态：与 useFetch 的三态模型完全一致
  // useFetch:    { isLoading, data,     error }
  // 表单提交:    { isSubmitting, isSuccess, submitError }
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const onSubmit = handleSubmit(async (formData) => {
    setIsSubmitting(true);
    setSubmitError(null);
    setIsSuccess(false);

    try {
      const result = await mockLogin(formData);
      setIsSuccess(true);
      console.log('登录成功，token:', result.token);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : '提交失败');
    } finally {
      setIsSubmitting(false);
    }
  });

  const showError = (field: keyof LoginForm): string | undefined =>
    touched[field] ? errors[field] : undefined;

  return (
    <form onSubmit={onSubmit}>
      <div>
        <label htmlFor="email">邮箱</label>
        <input id="email" name="email" value={values.email}
          onChange={handleChange} onBlur={handleBlur} />
        {showError('email') && <span role="alert">{showError('email')}</span>}
      </div>
      <div>
        <label htmlFor="password">密码</label>
        <input id="password" name="password" type="password" value={values.password}
          onChange={handleChange} onBlur={handleBlur} />
        {showError('password') && <span role="alert">{showError('password')}</span>}
      </div>

      {/* 提交状态反馈区域 */}
      {submitError && <div role="alert">{submitError}</div>}
      {isSuccess && <div>登录成功，正在跳转...</div>}

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? '登录中...' : '登录'}
      </button>
    </form>
  );
}

export default SubmitAwareForm;