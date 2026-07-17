import { useReducer } from 'react';

// ❶ 向导步骤枚举
type Step = 'account' | 'profile' | 'confirm';

// ❷ 状态类型：分两层——步骤状态和表单数据
interface WizardState {
  currentStep: Step;
  account: {
    username: string;
    email: string;
    password: string;
    confirmPassword: string;
  };
  profile: {
    fullName: string;
    phone: string;
    bio: string;
  };
  stepErrors: Partial<Record<Step, string>>;
  isSubmitting: boolean;
  submitResult: string | null;
}

type StepOrder = Step[];

const STEP_ORDER: StepOrder = ['account', 'profile', 'confirm'];

// ❸ Action 类型：按步骤组织
type WizardAction =
  | { type: 'UPDATE_ACCOUNT'; field: keyof WizardState['account']; value: string }
  | { type: 'UPDATE_PROFILE'; field: keyof WizardState['profile']; value: string }
  | { type: 'CLEAR_STEP_ERROR'; step: Step }
  | { type: 'SET_STEP_ERROR'; step: Step; error: string }
  | { type: 'NEXT_STEP' }
  | { type: 'PREV_STEP' }
  | { type: 'GO_TO_STEP'; step: Step }
  | { type: 'SET_SUBMITTING'; isSubmitting: boolean }
  | { type: 'SET_RESULT'; result: string }
  | { type: 'RESET' };

// ❹ 初始状态
const initialState: WizardState = {
  currentStep: 'account',
  account: {
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  },
  profile: {
    fullName: '',
    phone: '',
    bio: '',
  },
  stepErrors: {},
  isSubmitting: false,
  submitResult: null,
};

// ❺ Reducer 实现
function wizardReducer(state: WizardState, action: WizardAction): WizardState {
  switch (action.type) {
    case 'UPDATE_ACCOUNT':
      return {
        ...state,
        account: { ...state.account, [action.field]: action.value },
      };

    case 'UPDATE_PROFILE':
      return {
        ...state,
        profile: { ...state.profile, [action.field]: action.value },
      };

    case 'CLEAR_STEP_ERROR': {
      const { [action.step]: _, ...rest } = state.stepErrors;
      return { ...state, stepErrors: rest };
    }

    case 'SET_STEP_ERROR':
      return {
        ...state,
        stepErrors: { ...state.stepErrors, [action.step]: action.error },
      };

    case 'NEXT_STEP': {
      const currentIndex = STEP_ORDER.indexOf(state.currentStep);
      if (currentIndex < STEP_ORDER.length - 1) {
        return { ...state, currentStep: STEP_ORDER[currentIndex + 1] };
      }
      return state;
    }

    case 'PREV_STEP': {
      const currentIndex = STEP_ORDER.indexOf(state.currentStep);
      if (currentIndex > 0) {
        return { ...state, currentStep: STEP_ORDER[currentIndex - 1] };
      }
      return state;
    }

    case 'GO_TO_STEP':
      return { ...state, currentStep: action.step };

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

// ❻ 步骤验证函数
function validateStep(step: Step, data: WizardState): string | null {
  switch (step) {
    case 'account': {
      const { username, email, password, confirmPassword } = data.account;
      if (!username.trim() || username.length < 3) {
        return '用户名至少需要3个字符';
      }
      if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return '请输入有效的邮箱';
      }
      if (!password || password.length < 8) {
        return '密码至少需要8个字符';
      }
      if (password !== confirmPassword) {
        return '两次输入的密码不一致';
      }
      return null;
    }
    case 'profile': {
      const { fullName, phone } = data.profile;
      if (!fullName.trim()) {
        return '请输入真实姓名';
      }
      if (!phone.trim() || !/^1[3-9]\d{9}$/.test(phone)) {
        return '请输入有效的手机号';
      }
      return null;
    }
    case 'confirm':
      return null;
  }
}

// ❼ 向导组件
function RegisterWizard() {
  const [state, dispatch] = useReducer(wizardReducer, initialState);

  function handleNext() {
    const error = validateStep(state.currentStep, state);
    if (error) {
      dispatch({ type: 'SET_STEP_ERROR', step: state.currentStep, error });
      return;
    }
    dispatch({ type: 'CLEAR_STEP_ERROR', step: state.currentStep });
    dispatch({ type: 'NEXT_STEP' });
  }

  function handlePrev() {
    dispatch({ type: 'CLEAR_STEP_ERROR', step: state.currentStep });
    dispatch({ type: 'PREV_STEP' });
  }

  function handleSubmit() {
    dispatch({ type: 'SET_SUBMITTING', isSubmitting: true });

    setTimeout(() => {
      dispatch({ type: 'SET_SUBMITTING', isSubmitting: false });
      dispatch({ type: 'SET_RESULT', result: '注册成功！' });
    }, 1500);
  }

  function renderStep() {
    switch (state.currentStep) {
      case 'account':
        return (
          <div>
            <h3>步骤1：账户信息</h3>
            <input
              type="text"
              placeholder="用户名"
              value={state.account.username}
              onChange={(e) =>
                dispatch({ type: 'UPDATE_ACCOUNT', field: 'username', value: e.target.value })
              }
            />
            <input
              type="email"
              placeholder="邮箱"
              value={state.account.email}
              onChange={(e) =>
                dispatch({ type: 'UPDATE_ACCOUNT', field: 'email', value: e.target.value })
              }
            />
            <input
              type="password"
              placeholder="密码"
              value={state.account.password}
              onChange={(e) =>
                dispatch({ type: 'UPDATE_ACCOUNT', field: 'password', value: e.target.value })
              }
            />
            <input
              type="password"
              placeholder="确认密码"
              value={state.account.confirmPassword}
              onChange={(e) =>
                dispatch({ type: 'UPDATE_ACCOUNT', field: 'confirmPassword', value: e.target.value })
              }
            />
          </div>
        );

      case 'profile':
        return (
          <div>
            <h3>步骤2：个人信息</h3>
            <input
              type="text"
              placeholder="真实姓名"
              value={state.profile.fullName}
              onChange={(e) =>
                dispatch({ type: 'UPDATE_PROFILE', field: 'fullName', value: e.target.value })
              }
            />
            <input
              type="tel"
              placeholder="手机号"
              value={state.profile.phone}
              onChange={(e) =>
                dispatch({ type: 'UPDATE_PROFILE', field: 'phone', value: e.target.value })
              }
            />
            <textarea
              placeholder="个人简介（可选）"
              value={state.profile.bio}
              onChange={(e) =>
                dispatch({ type: 'UPDATE_PROFILE', field: 'bio', value: e.target.value })
              }
            />
          </div>
        );

      case 'confirm':
        return (
          <div>
            <h3>步骤3：确认信息</h3>
            <p>用户名：{state.account.username}</p>
            <p>邮箱：{state.account.email}</p>
            <p>真实姓名：{state.profile.fullName}</p>
            <p>手机号：{state.profile.phone}</p>
          </div>
        );
    }
  }

  return (
    <div>
      <div className="step-indicator">
        {STEP_ORDER.map((step, index) => (
          <span
            key={step}
            className={state.currentStep === step ? 'active' : ''}
          >
            {index + 1}. {step === 'account' ? '账户' : step === 'profile' ? '资料' : '确认'}
          </span>
        ))}
      </div>

      {state.stepErrors[state.currentStep] && (
        <p className="error">{state.stepErrors[state.currentStep]}</p>
      )}

      {renderStep()}

      {state.submitResult ? (
        <p>{state.submitResult}</p>
      ) : (
        <div className="navigation">
          {state.currentStep !== 'account' && (
            <button onClick={handlePrev} disabled={state.isSubmitting}>
              上一步
            </button>
          )}
          {state.currentStep !== 'confirm' ? (
            <button onClick={handleNext}>下一步</button>
          ) : (
            <button onClick={handleSubmit} disabled={state.isSubmitting}>
              {state.isSubmitting ? '提交中...' : '完成注册'}
            </button>
          )}
        </div>
      )}
    </div>
  );
}