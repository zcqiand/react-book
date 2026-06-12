import * as React from "react";
import { createContext, useState, useContext } from "react";
import { create } from "zustand";

/* ===================================================
   共享数据：一个包含 count 和 theme 的混合状态
   用同样的数据结构分别用 Context 和 Zustand 管理
   =================================================== */

interface SharedState {
  count: number;
  theme: "light" | "dark";
  user: string;
}

/* ===================================================
   Context 方案
   =================================================== */

const AppContext = createContext<SharedState | null>(null);

interface AppProviderProps {
  children: React.ReactNode;
  state: SharedState;
}

function AppProvider({ children, state }: AppProviderProps): React.ReactElement {
  return <AppContext value={state}>{children}</AppContext>;
}

function useAppContext(): SharedState {
  const ctx = useContext(AppContext);
  if (ctx === null) {
    throw new Error("useAppContext 必须在 AppProvider 内使用");
  }
  return ctx;
}

/* ===================================================
   Zustand 方案
   =================================================== */

interface ZustandState {
  count: number;
  theme: "light" | "dark";
  user: string;
}

const useZustandStore = create<ZustandState>(() => ({
  count: 0,
  theme: "light",
  user: "访客",
}));

/* ===================================================
   渲染计数器（模块级变量）
   =================================================== */

const renderCounts = {
  contextCountDisplay: 0,
  contextThemeDisplay: 0,
  contextUserDisplay: 0,
  zustandCountDisplay: 0,
  zustandThemeDisplay: 0,
  zustandUserDisplay: 0,
};

/* ===================================================
   Context 方案的三个子组件
   每个组件通过 useContext 拿到整个 state
   即使只用其中一个字段，state 中任何字段变化都会触发重渲染
   =================================================== */

function ContextCountDisplay(): React.ReactElement {
  const state = useAppContext();
  renderCounts.contextCountDisplay += 1;
  console.log(
    `[Context] CountDisplay 渲染 #${renderCounts.contextCountDisplay} —— count = ${state.count}`
  );

  return (
    <div className="p-2 bg-blue-50 rounded text-sm">
      <span className="font-mono text-blue-700">
        count = {state.count}（渲染 {renderCounts.contextCountDisplay} 次）
      </span>
    </div>
  );
}

function ContextThemeDisplay(): React.ReactElement {
  const state = useAppContext();
  renderCounts.contextThemeDisplay += 1;
  console.log(
    `[Context] ThemeDisplay 渲染 #${renderCounts.contextThemeDisplay} —— theme = ${state.theme}`
  );

  return (
    <div className="p-2 bg-green-50 rounded text-sm">
      <span className="font-mono text-green-700">
        theme = {state.theme}（渲染 {renderCounts.contextThemeDisplay} 次）
      </span>
    </div>
  );
}

function ContextUserDisplay(): React.ReactElement {
  const state = useAppContext();
  renderCounts.contextUserDisplay += 1;
  console.log(
    `[Context] UserDisplay 渲染 #${renderCounts.contextUserDisplay} —— user = ${state.user}`
  );

  return (
    <div className="p-2 bg-purple-50 rounded text-sm">
      <span className="font-mono text-purple-700">
        user = {state.user}（渲染 {renderCounts.contextUserDisplay} 次）
      </span>
    </div>
  );
}

/* ===================================================
   Zustand 方案的三个子组件
   每个组件通过 selector 只订阅自己关心的字段
   其他字段变化不会触发重渲染
   =================================================== */

function ZustandCountDisplay(): React.ReactElement {
  const count = useZustandStore((state) => state.count);
  renderCounts.zustandCountDisplay += 1;
  console.log(
    `[Zustand] CountDisplay 渲染 #${renderCounts.zustandCountDisplay} —— count = ${count}`
  );

  return (
    <div className="p-2 bg-blue-50 rounded text-sm">
      <span className="font-mono text-blue-700">
        count = {count}（渲染 {renderCounts.zustandCountDisplay} 次）
      </span>
    </div>
  );
}

function ZustandThemeDisplay(): React.ReactElement {
  const theme = useZustandStore((state) => state.theme);
  renderCounts.zustandThemeDisplay += 1;
  console.log(
    `[Zustand] ThemeDisplay 渲染 #${renderCounts.zustandThemeDisplay} —— theme = ${theme}`
  );

  return (
    <div className="p-2 bg-green-50 rounded text-sm">
      <span className="font-mono text-green-700">
        theme = {theme}（渲染 {renderCounts.zustandThemeDisplay} 次）
      </span>
    </div>
  );
}

function ZustandUserDisplay(): React.ReactElement {
  const user = useZustandStore((state) => state.user);
  renderCounts.zustandUserDisplay += 1;
  console.log(
    `[Zustand] UserDisplay 渲染 #${renderCounts.zustandUserDisplay} —— user = ${user}`
  );

  return (
    <div className="p-2 bg-purple-50 rounded text-sm">
      <span className="font-mono text-purple-700">
        user = {user}（渲染 {renderCounts.zustandUserDisplay} 次）
      </span>
    </div>
  );
}

/* ===================================================
   控制面板：同步更新两种方案的 state
   =================================================== */

function ControlPanel(): React.ReactElement {
  const [contextState, setContextState] = useState<SharedState>({
    count: 0,
    theme: "light",
    user: "访客",
  });

  const incrementCount = (): void => {
    const newCount = contextState.count + 1;
    setContextState((prev) => ({ ...prev, count: newCount }));
    useZustandStore.setState({ count: newCount });
  };

  const toggleTheme = (): void => {
    const newTheme = contextState.theme === "light" ? "dark" : "light";
    setContextState((prev) => ({ ...prev, theme: newTheme }));
    useZustandStore.setState({ theme: newTheme });
  };

  const cycleUser = (): void => {
    const users = ["访客", "张三", "李四", "王五"];
    const currentIndex = users.indexOf(contextState.user);
    const newUser = users[(currentIndex + 1) % users.length];
    setContextState((prev) => ({ ...prev, user: newUser }));
    useZustandStore.setState({ user: newUser });
  };

  const resetRenderCounts = (): void => {
    renderCounts.contextCountDisplay = 0;
    renderCounts.contextThemeDisplay = 0;
    renderCounts.contextUserDisplay = 0;
    renderCounts.zustandCountDisplay = 0;
    renderCounts.zustandThemeDisplay = 0;
    renderCounts.zustandUserDisplay = 0;
    console.log("— 渲染计数已重置 —");
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={incrementCount}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
        >
          count +1（只改 count）
        </button>
        <button
          onClick={toggleTheme}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 text-sm"
        >
          切换 theme（只改 theme）
        </button>
        <button
          onClick={cycleUser}
          className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 text-sm"
        >
          切换 user（只改 user）
        </button>
        <button
          onClick={resetRenderCounts}
          className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500 text-sm"
        >
          重置渲染计数
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Context 方案 */}
        <AppProvider state={contextState}>
          <div className="p-4 border-2 border-red-300 rounded bg-red-50/50">
            <h2 className="font-bold text-red-700 mb-3">
              Context 方案（全量订阅）
            </h2>
            <p className="text-xs text-red-600 mb-2">
              任何一个字段变化，三个组件全部重渲染
            </p>
            <div className="space-y-2">
              <ContextCountDisplay />
              <ContextThemeDisplay />
              <ContextUserDisplay />
            </div>
          </div>
        </AppProvider>

        {/* Zustand 方案 */}
        <div className="p-4 border-2 border-green-300 rounded bg-green-50/50">
          <h2 className="font-bold text-green-700 mb-3">
            Zustand 方案（selector 精确订阅）
          </h2>
          <p className="text-xs text-green-600 mb-2">
            只有订阅了变化字段的组件才重渲染
          </p>
          <div className="space-y-2">
            <ZustandCountDisplay />
            <ZustandThemeDisplay />
            <ZustandUserDisplay />
          </div>
        </div>
      </div>

      <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded border border-yellow-200 dark:border-yellow-800">
        <p className="text-sm text-yellow-800 dark:text-yellow-200">
          打开浏览器控制台（F12），点击按钮观察日志。Context 方案每次操作三个组件都渲染，Zustand 方案只有订阅了变化字段的那个组件渲染。
        </p>
      </div>
    </div>
  );
}

/* ===================================================
   主应用
   =================================================== */

function App(): React.ReactElement {
  return (
    <div className="min-h-screen p-8 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
        Context vs Zustand 性能对比
      </h1>
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        同样的数据结构（count + theme + user），同样的三个显示组件，不同的订阅机制带来不同的渲染次数。
      </p>
      <ControlPanel />
    </div>
  );
}

export default App;