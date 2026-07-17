// src/utils/validation.ts

// ❶ 验证用户名：至少3个字符，最多20个字符
export function validateUsername(username: string): string {
  if (username.length === 0) {
    return '用户名不能为空';
  }
  if (username.length < 3) {
    return '用户名至少需要3个字符';
  }
  if (username.length > 20) {
    return '用户名不能超过20个字符';
  }
  return '';   // 验证通过返回空字符串
}

// ❷ 验证邮箱：简单的正则表达式检查
export function validateEmail(email: string): string {
  if (email.length === 0) {
    return '邮箱不能为空';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return '请输入有效的邮箱格式';
  }
  return '';
}

// ❸ 验证密码：至少8个字符，包含字母和数字
export function validatePassword(password: string): string {
  if (password.length === 0) {
    return '密码不能为空';
  }
  if (password.length < 8) {
    return '密码至少需要8个字符';
  }
  if (!/[a-zA-Z]/.test(password) || !/[0-9]/.test(password)) {
    return '密码必须包含字母和数字';
  }
  return '';
}