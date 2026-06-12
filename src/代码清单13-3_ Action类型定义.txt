// ❶ 定义所有可能的 action 类型
type RegisterAction =
  | { type: 'SET_FIELD'; field: keyof RegisterState; value: string }
  | { type: 'SET_ERRORS'; errors: Record<string, string> }
  | { type: 'CLEAR_ERRORS'; field?: keyof RegisterState }
  | { type: 'SET_SUBMITTING'; isSubmitting: boolean }
  | { type: 'SET_RESULT'; result: string }
  | { type: 'RESET' };