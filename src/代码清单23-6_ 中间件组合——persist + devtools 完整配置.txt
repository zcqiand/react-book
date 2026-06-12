import * as React from "react";
import { create } from "zustand";
import { persist, devtools } from "zustand/middleware";

/* ===================================================
   带中间件的计数器 store
   persist: 状态自动持久化到 localStorage
   devtools: 支持 Redux DevTools 调试
   =================================================== */

interface CounterState {
  count: number;
  step: number;
}

interface CounterActions {
  increment: () => void;
  decrement: () => void;
  setStep: (step: number) => void;
  reset: () => void;
}

type CounterStore = CounterState & CounterActions;

const useCounterStore = create<CounterStore>()(
  devtools(
    persist(
      (set) => ({
        count: 0,
        step: 1,

        increment: () =>
          set(
            (state) => ({ count: state.count + state.step }),
            false,
            { type: "counter/increment" }
          ),

        decrement: () =>
          set(
            (state) => ({ count: state.count - state.step }),
            false,
            { type: "counter/decrement" }
          ),

        setStep: (step: number) =>
          set({ step }, undefined, "counter/setStep"),

        reset: () =>
          set({ count: 0, step: 1 }, undefined, "counter/reset"),
      }),
      {
        name: "counter-storage",
        partialize: (state) => ({ count: state.count, step: state.step }),
      }
    ),
    {
      name: "CounterStore",
      enabled: true,
    }
  )
);

/* ===================================================
   带中间件的设置 store
   persist 只持久化 theme，不持久化临时状态
   =================================================== */

interface SettingsState {
  theme: "light" | "dark";
  fontSize: number;
  sidebarCollapsed: boolean;
}

interface SettingsActions {
  toggleTheme: () => void;
  setFontSize: (size: number) => void;
  toggleSidebar: () => void;
}

type SettingsStore = SettingsState & SettingsActions;

const useSettingsStore = create<SettingsStore>()(
  devtools(
    persist(
      (set) => ({
        theme: "light",
        fontSize: 16,
        sidebarCollapsed: false,

        toggleTheme: () =>
          set(
            (state) => ({
              theme: state.theme === "light" ? "dark" : "light",
            }),
            false,
            { type: "settings/toggleTheme" }
          ),

        setFontSize: (size: number) =>
          set({ fontSize: size }, false, {
            type: "settings/setFontSize",
            fontSize: size,
          }),

        toggleSidebar: () =>
          set(
            (state) => ({ sidebarCollapsed: !state.sidebarCollapsed }),
            false,
            { type: "settings/toggleSidebar" }
          ),
      }),
      {
        name: "settings-storage",
        partialize: (state) => ({ theme: state.theme, fontSize: state.fontSize }),
      }
    ),
    {
      name: "SettingsStore",
      enabled: true,
    }
  )
);

/* ===================================================
   UI 组件
   =================================================== */

function CounterPanel(): React.ReactElement {
  const count = useCounterStore((state) => state.count);
  const step = useCounterStore((state) => state.step);
  const increment = useCounterStore((state) => state.increment);
  const decrement = useCounterStore((state) => state.decrement);
  const setStep = useCounterStore((state) => state.setStep);
  const reset = useCounterStore((state) => state.reset);

  return (
    <div className="p-4 bg-white dark:bg-gray-800 rounded shadow">
      <h3 className="font-bold text-gray-900 dark:text-white mb-3">
        计数器（persist + devtools）
      </h3>
      <p className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-4">
        {count}
      </p>
      <div className="flex items-center justify-center gap-2 mb-3">
        <label className="text-sm text-gray-600 dark:text-gray-400">
          步长：
        </label>
        {[1, 5, 10].map((s) => (
          <button
            key={s}
            onClick={() => setStep(s)}
            className={`px-3 py-1 rounded text-sm ${
              step === s
                ? "bg-blue-500 text-white"
                : "bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-white"
            }`}
          >
            {s}
          </button>
        ))}
      </div>
      <div className="flex justify-center gap-2">
        <button
          onClick={decrement}
          className="px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600"
        >
          -{step}
        </button>
        <button
          onClick={reset}
          className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
        >
          重置
        </button>
        <button
          onClick={increment}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          +{step}
        </button>
      </div>
      <p className="text-xs text-gray-400 mt-3 text-center">
        刷新页面后数据依然保留（localStorage 持久化）
      </p>
    </div>
  );
}

function SettingsPanel(): React.ReactElement {
  const theme = useSettingsStore((state) => state.theme);
  const fontSize = useSettingsStore((state) => state.fontSize);
  const sidebarCollapsed = useSettingsStore((state) => state.sidebarCollapsed);
  const toggleTheme = useSettingsStore((state) => state.toggleTheme);
  const setFontSize = useSettingsStore((state) => state.setFontSize);
  const toggleSidebar = useSettingsStore((state) => state.toggleSidebar);

  return (
    <div className="p-4 bg-white dark:bg-gray-800 rounded shadow">
      <h3 className="font-bold text-gray-900 dark:text-white mb-3">
        应用设置（partialize 选择性持久化）
      </h3>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-700 dark:text-gray-300">
            主题模式
          </span>
          <button
            onClick={toggleTheme}
            className="px-3 py-1 bg-purple-500 text-white rounded text-sm hover:bg-purple-600"
          >
            {theme === "light" ? "亮色" : "暗色"}
          </button>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-700 dark:text-gray-300">
            字体大小：{fontSize}px
          </span>
          <input
            type="range"
            min={12}
            max={24}
            value={fontSize}
            onChange={(e) => setFontSize(Number(e.target.value))}
            className="w-32"
          />
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-700 dark:text-gray-300">
            侧边栏
          </span>
          <button
            onClick={toggleSidebar}
            className="px-3 py-1 bg-gray-200 dark:bg-gray-600 rounded text-sm dark:text-white"
          >
            {sidebarCollapsed ? "已折叠" : "已展开"}
          </button>
        </div>
      </div>
      <p className="text-xs text-gray-400 mt-3">
        theme 和 fontSize 会被持久化；sidebarCollapsed 刷新后重置
      </p>
    </div>
  );
}

function DevtoolsHint(): React.ReactElement {
  return (
    <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded border border-yellow-200 dark:border-yellow-800">
      <p className="text-sm text-yellow-800 dark:text-yellow-200">
        安装 Redux DevTools 浏览器扩展后，可以在 DevTools 面板中看到
        CounterStore 和 SettingsStore 的所有 action 日志和状态快照。
      </p>
    </div>
  );
}

function App(): React.ReactElement {
  return (
    <div className="min-h-screen p-8 max-w-lg mx-auto space-y-4">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
        中间件组合：persist + devtools
      </h1>
      <DevtoolsHint />
      <CounterPanel />
      <SettingsPanel />
    </div>
  );
}

export default App;