// src/utils/loginValidation.ts

export function validateLoginEmail(email: string): string {
  if (email.length === 0) {
    return '邮箱不能为空';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return '请输入有效的邮箱格式';
  }
  return '';
}

export function validateLoginPassword(password: string): string {
  if (password.length === 0) {
    return '密码不能为空';
  }
  if (password.length < 6) {
    return '密码至少需要6个字符';
  }
  return '';
}