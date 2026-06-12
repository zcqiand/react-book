// 正例：始终创建新对象
function goodReducer(state: RegisterState, action: RegisterAction): RegisterState {
  switch (action.type) {
    case 'SET_FIELD':
      return { ...state, [action.field]: action.value };

    case 'SET_ERRORS':
      return { ...state, errors: action.errors };

    // ...
    default:
      return state;
  }
}