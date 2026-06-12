// src/components/RegisterForm.tsx
import { useReducer } from 'react';

// ❶ 定义状态的形状
interface RegisterState {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  errors: Record<string, string>;
  isSubmitting: boolean;
  submitResult: string | null;
}

// ❷ 初始状态
const initialState: RegisterState = {
  username: '',
  email: '',
  password: '',
  confirmPassword: '',
  errors: {},
  isSubmitting: false,
  submitResult: null,
};