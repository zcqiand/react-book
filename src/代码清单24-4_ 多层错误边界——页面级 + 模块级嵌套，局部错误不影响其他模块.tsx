import * as React from "react";
// 复用代码清单24-2 的 ErrorBoundary 类组件、FallbackProps 类型
// 复用代码清单24-2 的 BuggyCounter（这里改名为 CrashableCounter，结构相同）

/* ===================================================
   页面级降级 UI：当整个页面崩溃时显示
   =================================================== */

function PageFallback({
  error,
  resetErrorBoundary,
}: FallbackProps): React.ReactElement {
  return (
    <div className="min-h-[300px] flex items-center justify-center bg-red-50 dark:bg-red-900/10 rounded-lg border-2 border-red-200 dark:border-red-800">
      <div className="text-center p-8">
        <h2 className="text-xl font-bold text-red-700 dark:text-red-300 mb-2">
          页面加载失败
        </h2>
        <p className="text-sm text-red-600 dark:text-red-400 mb-4">
          {error?.message}
        </p>
        <button
          onClick={resetErrorBoundary}
          className="px-6 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          重新加载页面
        </button>
      </div>
    </div>
  );
}

/* ===================================================
   模块级降级 UI：当某个模块崩溃时显示
   不影响页面其他部分
   =================================================== */

function ModuleFallback({
  error,
  resetErrorBoundary,
}: FallbackProps): React.ReactElement {
  return (
    <div className="p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded text-center">
      <p className="text-sm text-amber-700 dark:text-amber-300 mb-1">
        模块暂时不可用
      </p>
      <p className="text-xs text-amber-600 dark:text-amber-400 mb-3">
        {error?.message}
      </p>
      <button
        onClick={resetErrorBoundary}
        className="px-4 py-1.5 bg-amber-500 text-white rounded text-sm hover:bg-amber-600"
      >
        重试此模块
      </button>
    </div>
  );
}

/* ===================================================
   故意崩溃的计数器（结构同代码清单24-2 的 BuggyCounter，
   增加一个 name 属性用于区分多个实例）
   =================================================== */

interface CrashableCounterProps {
  name: string;
  threshold?: number;
}

function CrashableCounter({
  name,
  threshold = 3,
}: CrashableCounterProps): React.ReactElement {
  const [count, setCount] = React.useState<number>(0);
  if (count >= threshold) {
    throw new Error(`${name} 崩溃了（count = ${count}）`);
  }
  return (
    <div className="p-4 bg-white dark:bg-gray-800 rounded shadow">
      <h4 className="font-bold text-gray-900 dark:text-white mb-2">{name}</h4>
      <p className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-3">
        {count}
      </p>
      <button
        onClick={() => setCount((prev) => prev + 1)}
        className="w-full py-2 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
      >
        +1（到 {threshold} 崩溃）
      </button>
    </div>
  );
}

/* ===================================================
   稳定组件：不会崩溃，用于验证错误隔离效果
   =================================================== */

function StableWidget({ title }: { title: string }): React.ReactElement {
  const [value, setValue] = React.useState<number>(0);
  return (
    <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded">
      <h4 className="font-bold text-green-700 dark:text-green-300">{title}</h4>
      <div className="flex items-center gap-2 mt-2">
        <span className="text-2xl font-bold text-green-700 dark:text-green-300">
          {value}
        </span>
        <button
          onClick={() => setValue((prev) => prev + 1)}
          className="w-8 h-8 bg-green-500 text-white rounded hover:bg-green-600"
        >
          +
        </button>
      </div>
    </div>
  );
}

/* ===================================================
   关键结构：每个独立模块各自被模块级 ErrorBoundary 包裹，
   整个页面被页面级 ErrorBoundary 兜底
   =================================================== */

function DashboardPage(): React.ReactElement {
  return (
    <div className="space-y-4">
      {/* 页面头部：稳定内容，不被 ErrorBoundary 包裹 */}
      <header>{/* ... */}</header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* 侧边栏模块：每个独立模块各自一层 ErrorBoundary */}
        <aside className="space-y-4">
          <ErrorBoundary fallback={ModuleFallback}>
            <CrashableCounter name="访问量统计" threshold={3} />
          </ErrorBoundary>
          <ErrorBoundary fallback={ModuleFallback}>
            <StableWidget title="在线用户" />
          </ErrorBoundary>
        </aside>

        {/* 主内容区域：模块级 ErrorBoundary 隔离每个业务模块 */}
        <main className="md:col-span-2 space-y-4">
          <ErrorBoundary fallback={ModuleFallback}>
            <CrashableCounter name="收入概览" threshold={3} />
          </ErrorBoundary>
          {/* ...其余模块（订单数 / 错误率 / 最近活动）结构相同，
              每个都被 ErrorBoundary + ModuleFallback 包裹 */}
        </main>
      </div>
    </div>
  );
}

/* ===================================================
   主应用：页面级 ErrorBoundary 在最外层兜底
   =================================================== */

function App(): React.ReactElement {
  return (
    <div className="min-h-screen p-8 max-w-4xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
        多层错误边界：局部错误不影响全局
      </h1>

      {/* 页面级 ErrorBoundary：兜底，捕获未被模块级捕获的错误（如布局本身崩溃） */}
      <ErrorBoundary fallback={PageFallback}>
        <DashboardPage />
      </ErrorBoundary>
    </div>
  );
}

export default App;