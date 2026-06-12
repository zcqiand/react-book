// ❶ reducer 函数
function registerReducer(state: RegisterState, action: RegisterAction): RegisterState {
  switch (action.type) {
    case 'SET_FIELD': {
      // ❷ 不可变更新：创建新对象，不修改原 state
      const { field, value } = action;
      if (field === 'errors' || field === 'isSubmitting' || field === 'submitResult') {
        return state; // 这几个字段不通过 SET_FIELD 设置
      }
      return { ...state, [field]: value };
    }

    case 'SET_ERRORS':
      return { ...state, errors: action.errors };

    case 'CLEAR_ERRORS':
      if (action.field) {
        const { [action.field]: _, ...restErrors } = state.errors;
        return { ...state, errors: restErrors };
      }
      return { ...state, errors: {} };

    case 'SET_SUBMITTING':
      return { ...state, isSubmitting: action.isSubmitting };

    case 'SET_RESULT':
      return { ...state, submitResult: action.result };

    case 'RESET':
      return initialState;

    default:
      return state;
  }
}