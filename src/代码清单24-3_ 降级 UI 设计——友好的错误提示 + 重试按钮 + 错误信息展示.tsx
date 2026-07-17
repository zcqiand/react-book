import * as React from "react";
// 复用代码清单24-2 的 ErrorBoundary 类组件与 FallbackProps 类型
// type FallbackProps = { error: Error | null; resetErrorBoundary: () => void };

/* ===================================================
   降级 UI 方案一：简洁内联提示（适合小型模块）
   =================================================== */

function InlineFallback({
  error,
  resetErrorBoundary,
}: FallbackProps): React.ReactElement {
  return (
    <div className="flex items-center justify-between p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded">
      <div className="flex items-center gap-2">
        <span className="text-amber-600 text-lg" role="img" aria-label="警告">
          &#9888;
        </span>
        <span className="text-sm text-amber-800 dark:text-amber-200">
          加载失败：{error?.message}
        </span>
      </div>
      <button
        onClick={resetErrorBoundary}
        className="px-3 py-1 bg-amber-500 text-white rounded text-sm hover:bg-amber-600"
      >
        重试
      </button>
    </div>
  );
}

/* ===================================================
   降级 UI 方案二：卡片式提示（适合中等模块）
   =================================================== */

function CardFallback({
  error,
  resetErrorBoundary,
}: FallbackProps): React.ReactElement {
  return (
    <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow border border-red-100 dark:border-red-900">
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 bg-red-100 dark:bg-red-900/40 rounded-full flex items-center justify-center flex-shrink-0">
          <svg
            className="w-5 h-5 text-red-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"
            />
          </svg>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-1">
            内容加载失败
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
            这个模块遇到了问题，请稍后再试。如果问题持续存在，请联系管理员。
          </p>
          <details className="mb-3">
            <summary className="text-xs text-gray-500 dark:text-gray-400 cursor-pointer hover:text-gray-700 dark:hover:text-gray-300">
              查看技术详情
            </summary>
            <pre className="mt-2 p-3 bg-gray-50 dark:bg-gray-900 rounded text-xs text-gray-600 dark:text-gray-400 overflow-x-auto whitespace-pre-wrap break-all">
              {error?.message}
            </pre>
          </details>
          <div className="flex gap-2">
            <button
              onClick={resetErrorBoundary}
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm font-medium"
            >
              重新加载
            </button>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-300 dark:hover:bg-gray-500 text-sm"
            >
              刷新页面
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ===================================================
   降级 UI 方案三：全屏提示（适合页面级错误）
   =================================================== */

function FullPageFallback({
  error,
  resetErrorBoundary,
}: FallbackProps): React.ReactElement {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-8">
      <div className="max-w-md w-full text-center">
        <div className="w-20 h-20 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg
            className="w-10 h-10 text-red-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"
            />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          页面出了点问题
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          抱歉，页面加载时遇到了意外错误。你可以尝试重新加载，
          或者返回首页。
        </p>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 mb-6 text-left">
          <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            错误信息
          </p>
          <p className="text-sm text-red-600 dark:text-red-400 break-words">
            {error?.message ?? "未知错误"}
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <button
            onClick={resetErrorBoundary}
            className="w-full py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium text-base"
          >
            重新加载
          </button>
          <button
            onClick={() => window.location.reload()}
            className="w-full py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 text-base"
          >
            刷新整个页面
          </button>
        </div>
      </div>
    </div>
  );
}

/* ===================================================
   用于演示的会崩溃的组件（结构同代码清单24-2 的 BuggyCounter）
   =================================================== */

interface CrashableProps {
  crashAfter?: number;
  label: string;
}

function CrashableComponent({
  crashAfter = 2,
  label,
}: CrashableProps): React.ReactElement {
  const [clicks, setClicks] = React.useState<number>(0);
  if (clicks >= crashAfter) {
    throw new Error(`${label} 崩溃了：点击次数达到 ${clicks} 次`);
  }
  return (
    <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded text-center">
      <p className="text-2xl font-bold text-blue-900 dark:text-blue-100 mb-2">
        已点击 {clicks} 次
      </p>
      <button
        onClick={() => setClicks((prev) => prev + 1)}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
      >
        点击
      </button>
    </div>
  );
}

/* ===================================================
   主应用：三种方案按模块重要性分别套用对应粒度的 fallback
   =================================================== */

function App(): React.ReactElement {
  return (
    <div className="min-h-screen p-8 max-w-3xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
        降级 UI 设计：三种方案
      </h1>

      {/* 方案一：内联提示（小型模块） */}
      <ErrorBoundary fallback={InlineFallback}>
        <CrashableComponent label="内联回退测试" crashAfter={2} />
      </ErrorBoundary>

      {/* 方案二：卡片提示（中等模块） */}
      <ErrorBoundary fallback={CardFallback}>
        <CrashableComponent label="卡片回退测试" crashAfter={2} />
      </ErrorBoundary>

      {/* 方案三：全屏提示（页面级） */}
      <ErrorBoundary fallback={FullPageFallback}>
        <CrashableComponent label="全屏回退测试" crashAfter={2} />
      </ErrorBoundary>

      {/* 设计原则：不显示空白 / 避免技术术语 / 始终提供恢复操作 / 技术详情默认折叠 */}
    </div>
  );
}

export default App;