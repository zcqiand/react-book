import { produce } from 'immer';

function immerReducer(state: RegisterState, action: RegisterAction): RegisterState {
  return produce(state, (draft) => {
    switch (action.type) {
      case 'SET_FIELD':
        draft[action.field] = action.value;
        break;
      case 'SET_ERRORS':
        draft.errors = action.errors;
        break;
      // ...
    }
  });
}