import * as React from "react";

/* ===================================================
   ErrorBoundary 完整 TypeScript 类型定义
   =================================================== */

interface ErrorInfo {
  componentStack: string;
}

interface ErrorBoundaryProps {
  /** 出错时显示的降级 UI */
  fallback: React.ReactNode;
  /** 子组件 */
  children: React.ReactNode;
  /** 可选：错误发生时的回调，用于日志上报 */
  onError?: (error: Error, info: ErrorInfo) => void;
  /** 可选：用于外部控制重置的 key，key 变化时重置错误状态 */
  resetKeys?: Array<unknown>;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

/* ===================================================
   ErrorBoundary 类组件实现
   React 目前只支持类组件作为错误边界
   （Hooks 中没有 useErrorBoundary 等官方 API）
   =================================================== */

class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  /* --- 静态方法：渲染阶段调用，返回新的 state --- */
  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    // getDerivedStateFromError 在渲染阶段被调用
    // 这里不能有副作用（不能调用 setState 以外的东西）
    // 唯一的职责：把错误信息记录到 state 中，触发重新渲染显示 fallback
    return {
      hasError: true,
      error,
    };
  }

  /* --- 实例方法：提交阶段调用，可以执行副作用 --- */
  componentDidCatch(error: Error, info: ErrorInfo): void {
    // componentDidCatch 在提交阶段被调用
    // 这里适合做副作用操作：日志上报、错误监控等
    console.error("[ErrorBoundary] 捕获到渲染错误：", error);
    console.error("[ErrorBoundary] 组件堆栈：", info.componentStack);

    // 调用外部回调（如果提供了）
    if (this.props.onError) {
      this.props.onError(error, info);
    }
  }

  /* --- 重置错误状态的方法，传递给 fallback 使用 --- */
  resetErrorBoundary = (): void => {
    this.setState({
      hasError: false,
      error: null,
    });
  };

  /* --- 监听 resetKeys 变化，自动重置错误状态 --- */
  componentDidUpdate(
    prevProps: ErrorBoundaryProps,
    _prevState: ErrorBoundaryState
  ): void {
    const { hasError } = this.state;
    const { resetKeys } = this.props;

    if (hasError && resetKeys) {
      // 当 resetKeys 中任何一个值发生变化时，重置错误状态
      const hasResetKeyChanged = resetKeys.some(
        (key, index) => key !== prevProps.resetKeys?.[index]
      );
      if (hasResetKeyChanged) {
        console.log("[ErrorBoundary] resetKeys 变化，自动重置错误状态");
        this.setState({
          hasError: false,
          error: null,
        });
      }
    }
  }

  render(): React.ReactNode {
    const { hasError, error } = this.state;
    const { fallback, children } = this.props;

    if (hasError) {
      // 如果 fallback 是函数，传入错误信息和重置方法
      // 这允许 fallback 组件自定义展示错误细节并提供重试按钮
      if (typeof fallback === "function") {
        return fallback({
          error,
          resetErrorBoundary: this.resetErrorBoundary,
        });
      }
      // 如果 fallback 是 ReactNode（JSX），直接渲染
      return fallback;
    }

    return children;
  }
}

/* ===================================================
   导出 fallback 的 props 类型，方便外部使用
   =================================================== */

interface FallbackProps {
  error: Error | null;
  resetErrorBoundary: () => void;
}

export type { FallbackProps, ErrorInfo };
export { ErrorBoundary };

/* ===================================================
   测试用组件：一个会在点击后崩溃的计数器
   =================================================== */

function BuggyCounter(): React.ReactElement {
  const [count, setCount] = React.useState<number>(0);

  if (count >= 3) {
    throw new Error(
      `BuggyCounter 崩溃了！count 达到 ${count}，模拟渲染阶段的致命错误`
    );
  }

  return (
    <div className="p-4 bg-white dark:bg-gray-800 rounded shadow text-center">
      <p className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
        {count}
      </p>
      <p className="text-sm text-gray-500 mb-3">
        点击到 3 就会崩溃
      </p>
      <button
        onClick={() => setCount((prev) => prev + 1)}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        +1
      </button>
    </div>
  );
}

/* ===================================================
   自定义 fallback 组件：展示错误信息和重试按钮
   =================================================== */

function ErrorFallback({
  error,
  resetErrorBoundary,
}: FallbackProps): React.ReactElement {
  return (
    <div className="p-6 bg-red-50 dark:bg-red-900/20 rounded border border-red-200 dark:border-red-800">
      <h3 className="text-lg font-bold text-red-700 dark:text-red-300 mb-2">
        组件出错了
      </h3>
      <p className="text-sm text-red-600 dark:text-red-400 mb-2">
        {error?.message ?? "未知错误"}
      </p>
      <details className="text-xs text-gray-500 dark:text-gray-400 mb-4">
        <summary className="cursor-pointer">错误堆栈</summary>
        <pre className="mt-2 whitespace-pre-wrap break-all">
          {error?.stack}
        </pre>
      </details>
      <button
        onClick={resetErrorBoundary}
        className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
      >
        重试
      </button>
    </div>
  );
}

/* ===================================================
   日志上报回调（模拟）
   =================================================== */

function handleBoundaryError(error: Error, info: ErrorInfo): void {
  // 实际项目中，这里可以接入 Sentry、LogRocket 等错误监控服务
  console.log("[handleBoundaryError] 模拟日志上报：", {
    message: error.message,
    componentStack: info.componentStack,
    timestamp: new Date().toISOString(),
  });
}

/* ===================================================
   主应用
   =================================================== */

function App(): React.ReactElement {
  const [resetKey, setResetKey] = React.useState<number>(0);

  return (
    <div className="min-h-screen p-8 max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
        ErrorBoundary 完整实现
      </h1>

      <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded border border-yellow-200 dark:border-yellow-800">
        <p className="text-sm text-yellow-800 dark:text-yellow-200">
          点击 +1 按钮，当计数器达到 3 时组件会抛出错误。
          ErrorBoundary 会捕获错误并显示 fallback UI。
          点击"重试"按钮可以重置错误状态，恢复组件。
        </p>
      </div>

      {/* 使用函数形式的 fallback，可以拿到 error 和 resetErrorBoundary */}
      <ErrorBoundary
        fallback={ErrorFallback}
        onError={handleBoundaryError}
        resetKeys={[resetKey]}
      >
        <BuggyCounter />
      </ErrorBoundary>

      {/* 外部重置按钮：改变 resetKey 触发自动重置 */}
      <button
        onClick={() => setResetKey((prev) => prev + 1)}
        className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 text-sm"
      >
        外部重置（改变 resetKey）
      </button>

      <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded">
        <h3 className="font-bold text-gray-900 dark:text-white mb-2">
          代码要点
        </h3>
        <ul className="text-sm text-gray-700 dark:text-gray-300 space-y-1 list-disc list-inside">
          <li>
            <code>getDerivedStateFromError</code>：渲染阶段调用，纯函数，
            只负责更新 state
          </li>
          <li>
            <code>componentDidCatch</code>：提交阶段调用，可以执行副作用（日志上报）
          </li>
          <li>
            <code>resetErrorBoundary</code>：重置 hasError 状态，让子组件重新渲染
          </li>
          <li>
            <code>resetKeys</code>：当指定值变化时自动重置错误状态
          </li>
          <li>
            fallback 支持两种形式：ReactNode（静态 UI）或函数（可拿到 error 和重置方法）
          </li>
        </ul>
      </div>
    </div>
  );
}

export default App;