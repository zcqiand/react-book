// src/components/RegistrationFormWithHook.tsx
// 对比代码清单18-2：组件只负责「定义规则 + 渲染 UI」，状态管理全交给 useForm
// 代码量从 80+ 行降到约 30 行，新增字段时只需改类型和 validate 函数

import useForm from '../hooks/useForm';

interface FormValues {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
}

// 验证函数与代码清单18-2 完全一致，但组件本身大幅简化
function validate(values: FormValues) {
  const errors: Partial<Record<keyof FormValues, string>> = {};
  if (values.username.length < 3) errors.username = '用户名至少3个字符';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = '邮箱格式不正确';
  if (values.password.length < 6) errors.password = '密码至少6个字符';
  else if (!/(?=.*[A-Z])(?=.*\d)/.test(values.password)) errors.password = '密码需含大写字母和数字';
  if (values.password !== values.confirmPassword) errors.confirmPassword = '两次密码不一致';
  return errors;
}

function RegistrationFormWithHook() {
  const { values, errors, touched, handleChange, handleBlur, handleSubmit } =
    useForm<FormValues>({
      initialValues: { username: '', email: '', password: '', confirmPassword: '' },
      validate,
    });

  // 辅助函数：只有 touched 过的字段才显示错误
  const showError = (field: keyof FormValues): string | undefined =>
    touched[field] ? errors[field] : undefined;

  return (
    <form onSubmit={handleSubmit((data) => console.log('提交:', data))}>
      <div>
        <label htmlFor="username">用户名</label>
        <input id="username" name="username" value={values.username}
          onChange={handleChange} onBlur={handleBlur} />
        {showError('username') && <span role="alert">{showError('username')}</span>}
      </div>
      <div>
        <label htmlFor="email">邮箱</label>
        <input id="email" name="email" type="email" value={values.email}
          onChange={handleChange} onBlur={handleBlur} />
        {showError('email') && <span role="alert">{showError('email')}</span>}
      </div>
      <div>
        <label htmlFor="password">密码</label>
        <input id="password" name="password" type="password" value={values.password}
          onChange={handleChange} onBlur={handleBlur} />
        {showError('password') && <span role="alert">{showError('password')}</span>}
      </div>
      <div>
        <label htmlFor="confirmPassword">确认密码</label>
        <input id="confirmPassword" name="confirmPassword" type="password"
          value={values.confirmPassword} onChange={handleChange} onBlur={handleBlur} />
        {showError('confirmPassword') && <span role="alert">{showError('confirmPassword')}</span>}
      </div>
      <button type="submit">注册</button>
    </form>
  );
}

export default RegistrationFormWithHook;