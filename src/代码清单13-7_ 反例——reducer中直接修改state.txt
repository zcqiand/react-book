// 反例：不要这样做
function badReducer(state: RegisterState, action: RegisterAction): RegisterState {
  switch (action.type) {
    case 'SET_FIELD':
      // ❶ 直接修改 state
      state[action.field] = action.value;
      return state;

    case 'SET_ERRORS':
      // ❷ 也是直接修改
      state.errors = action.errors;
      return state;

    // ...
    default:
      return state;
  }
}