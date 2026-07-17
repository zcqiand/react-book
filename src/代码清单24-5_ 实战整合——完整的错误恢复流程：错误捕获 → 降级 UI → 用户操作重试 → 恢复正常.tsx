import * as React from "react";
// 复用代码清单24-2 的 ErrorBoundary 类组件（含 resetKeys 自动重置能力）
// 复用 FallbackProps / ErrorInfo 类型

/* ===================================================
   模拟 API 服务：根据 shouldFail 决定是否抛错
   =================================================== */

interface Article {
  id: string;
  title: string;
  summary: string;
  author: string;
}

const ARTICLES: Article[] = [
  { id: "a-001", title: "React 19 新特性详解", summary: "深入理解 React 19 带来的 Actions、use 等新 API", author: "张明" },
  { id: "a-002", title: "TypeScript 5.x 实践指南", summary: "从类型推断到泛型编程的进阶之路", author: "李华" },
  { id: "a-003", title: "错误边界最佳实践", summary: "如何用 Error Boundary 构建健壮的 React 应用", author: "王磊" },
];

function fetchArticles(shouldFail: boolean): Article[] {
  if (shouldFail) {
    throw new Error("数据加载失败：服务器返回 500 Internal Server Error");
  }
  return ARTICLES;
}

/* ===================================================
   文章列表组件：渲染阶段调用 fetchArticles，
   shouldFail=true 时在渲染阶段抛出错误（关键：错误发生在 render）
   =================================================== */

function ArticleList({ shouldFail }: { shouldFail: boolean }): React.ReactElement {
  const articles = fetchArticles(shouldFail); // 渲染阶段取数据，模拟崩溃点
  return (
    <div className="space-y-3">
      {articles.map((article) => (
        <article key={article.id} className="p-4 bg-white dark:bg-gray-800 rounded shadow">
          <h4 className="font-bold text-gray-900 dark:text-white mb-1">{article.title}</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{article.summary}</p>
          <p className="text-xs text-gray-500">作者：{article.author}</p>
        </article>
      ))}
    </div>
  );
}

/* ===================================================
   稳定组件 + 错误日志面板：验证错误隔离效果
   =================================================== */

function UserPanel(): React.ReactElement {
  const [theme, setTheme] = React.useState<"light" | "dark">("light");
  // ...渲染主题切换按钮（结构省略，与代码清单24-4 的 StableWidget 类似）
  return <div>{/* ... */}</div>;
}

interface ErrorLogEntry {
  id: number;
  message: string;
  timestamp: string;
}

function ErrorLogPanel({ logs }: { logs: ErrorLogEntry[] }): React.ReactElement {
  // ...展示 componentDidCatch 通过 onError 回调上报的错误历史
  return <div>{/* ... */}</div>;
}

/* ===================================================
   文章列表的降级 UI：调用 resetErrorBoundary 触发手动恢复
   =================================================== */

function ArticleListFallback({
  error,
  resetErrorBoundary,
}: FallbackProps): React.ReactElement {
  return (
    <div className="p-6 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200">
      <h3 className="font-bold text-red-700 dark:text-red-300 mb-1">文章列表加载失败</h3>
      <p className="text-sm text-red-600 dark:text-red-400 mb-3">{error?.message}</p>
      <button
        onClick={resetErrorBoundary}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
      >
        重新加载文章列表
      </button>
    </div>
  );
}

/* ===================================================
   主应用：shouldFail 控制数据源状态，retryCount 驱动 resetKeys 自动重置
   =================================================== */

function App(): React.ReactElement {
  const [shouldFail, setShouldFail] = React.useState<boolean>(false);
  const [errorLogs, setErrorLogs] = React.useState<ErrorLogEntry[]>([]);
  const logIdRef = React.useRef<number>(0);
  const [retryCount, setRetryCount] = React.useState<number>(0);

  // onError 回调：componentDidCatch 阶段触发，记录到错误日志面板
  const handleArticleError = (error: Error, _info: ErrorInfo): void => {
    setErrorLogs((prev) => [
      { id: logIdRef.current++, message: error.message, timestamp: new Date().toLocaleTimeString("zh-CN") },
      ...prev,
    ]);
  };

  // 路径一：仅重置 UI（直接点降级 UI 里的"重新加载文章列表"按钮）
  // 路径二：先治本再重置——修复数据源 shouldFail=false，再 bump retryCount 触发 resetKeys
  const triggerFailure = (): void => setShouldFail(true);
  const triggerRecovery = (): void => {
    setShouldFail(false); // 修复数据源
    setRetryCount((prev) => prev + 1); // 改变 resetKeys，ErrorBoundary 自动重置
  };

  return (
    <div className="min-h-screen p-8 max-w-3xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
        实战整合：完整的错误恢复流程
      </h1>

      {/* 控制台：模拟后端服务的正常/异常切换 */}
      <div className="flex gap-3">
        <button onClick={triggerFailure} className="px-4 py-2 bg-red-500 text-white rounded text-sm">
          模拟服务故障
        </button>
        <button onClick={triggerRecovery} className="px-4 py-2 bg-green-500 text-white rounded text-sm">
          恢复服务并重试
        </button>
      </div>

      {/* 页面内容区域：文章列表被 ErrorBoundary 包裹；右侧稳定组件不受影响 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2">
          <ErrorBoundary
            fallback={ArticleListFallback}
            onError={handleArticleError}
            resetKeys={[retryCount]}
          >
            <ArticleList shouldFail={shouldFail} />
          </ErrorBoundary>
        </div>
        <div className="space-y-4">
          <UserPanel />
          <ErrorLogPanel logs={errorLogs} />
        </div>
      </div>

      {/* 流程说明：六步闭环——正常运行 → 触发故障 → 降级 UI → 错误隔离 → 用户恢复 → 恢复正常
          详见下方正文，此处省略页内说明列表 */}
    </div>
  );
}

export default App;