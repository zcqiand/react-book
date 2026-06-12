function RegisterForm() {
  // ❶ useReducer 接收 reducer 和初始状态
  const [state, dispatch] = useReducer(registerReducer, initialState);

  // ❷ 封装字段更新的辅助函数
  function handleFieldChange(field: keyof RegisterState, value: string) {
    // 输入时清除该字段的错误提示
    dispatch({ type: 'CLEAR_ERRORS', field });
    dispatch({ type: 'SET_FIELD', field, value });
  }

  // ❸ 表单提交逻辑
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const errors = validateForm(state);
    if (Object.keys(errors).length > 0) {
      dispatch({ type: 'SET_ERRORS', errors });
      return;
    }

    dispatch({ type: 'SET_SUBMITTING', isSubmitting: true });
    dispatch({ type: 'SET_RESULT', result: '' });

    // 模拟提交
    setTimeout(() => {
      dispatch({ type: 'SET_SUBMITTING', isSubmitting: false });
      dispatch({ type: 'SET_RESULT', result: '注册成功！' });
      dispatch({ type: 'RESET' });
    }, 1000);
  }

  function validateForm(s: RegisterState): Record<string, string> {
    const errors: Record<string, string> = {};

    if (!s.username.trim()) {
      errors.username = '用户名不能为空';
    } else if (s.username.length < 3) {
      errors.username = '用户名至少3个字符';
    }

    if (!s.email.trim()) {
      errors.email = '邮箱不能为空';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.email)) {
      errors.email = '邮箱格式不正确';
    }

    if (!s.password) {
      errors.password = '密码不能为空';
    } else if (s.password.length < 8) {
      errors.password = '密码至少8个字符';
    }

    if (s.password !== s.confirmPassword) {
      errors.confirmPassword = '两次输入的密码不一致';
    }

    return errors;
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <input
          type="text"
          placeholder="用户名"
          value={state.username}
          onChange={(e) => handleFieldChange('username', e.target.value)}
        />
        {state.errors.username && <span>{state.errors.username}</span>}
      </div>
      <div>
        <input
          type="email"
          placeholder="邮箱"
          value={state.email}
          onChange={(e) => handleFieldChange('email', e.target.value)}
        />
        {state.errors.email && <span>{state.errors.email}</span>}
      </div>
      <div>
        <input
          type="password"
          placeholder="密码"
          value={state.password}
          onChange={(e) => handleFieldChange('password', e.target.value)}
        />
        {state.errors.password && <span>{state.errors.password}</span>}
      </div>
      <div>
        <input
          type="password"
          placeholder="确认密码"
          value={state.confirmPassword}
          onChange={(e) => handleFieldChange('confirmPassword', e.target.value)}
        />
        {state.errors.confirmPassword && <span>{state.errors.confirmPassword}</span>}
      </div>
      <button type="submit" disabled={state.isSubmitting}>
        {state.isSubmitting ? '提交中...' : '注册'}
      </button>
      {state.submitResult && <p>{state.submitResult}</p>}
    </form>
  );
}