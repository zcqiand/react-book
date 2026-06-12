import * as React from "react";
import { create } from "zustand";

interface UserProfile {
  name: string;
  email: string;
  avatarUrl: string;
}

interface AppState {
  count: number;
  theme: "light" | "dark";
  user: UserProfile;
  increment: () => void;
  toggleTheme: () => void;
  updateUserName: (name: string) => void;
}

const useAppStore = create<AppState>((set) => ({
  count: 0,
  theme: "light",
  user: { name: "张三", email: "zhang@example.com", avatarUrl: "/avatar.png" },
  increment: () => set((state) => ({ count: state.count + 1 })),
  toggleTheme: () =>
    set((state) => ({
      theme: state.theme === "light" ? "dark" : "light",
    })),
  updateUserName: (name: string) =>
    set((state) => ({ user: { ...state.user, name } })),
}));

/* --- 全量订阅组件：订阅整个 store，任何字段变化都会重渲染 --- */

let fullSubRenderCount = 0;

function FullSubscriptionCounter(): React.ReactElement {
  const store = useAppStore();
  fullSubRenderCount += 1;
  console.log(
    `[FullSubscriptionCounter] 第 ${fullSubRenderCount} 次渲染 —— 触发原因：store 中某个字段变了`
  );

  return (
    <div className="p-4 border-2 border-red-300 rounded bg-red-50">
      <h2 className="font-bold text-red-700 mb-2">
        全量订阅组件（渲染次数：{fullSubRenderCount}）
      </h2>
      <p className="text-sm text-red-600">
        订阅了整个 store —— count、theme、user 任何一个变化都会导致重渲染
      </p>
      <p className="text-sm text-gray-700 mt-2">
        当前 count = {store.count}，theme = {store.theme}
      </p>
    </div>
  );
}

/* --- 选择性订阅组件：只订阅 count，其他字段变化不会触发重渲染 --- */

let selectorRenderCount = 0;

function SelectorCounter(): React.ReactElement {
  const count = useAppStore((state) => state.count);
  selectorRenderCount += 1;
  console.log(
    `[SelectorCounter] 第 ${selectorRenderCount} 次渲染 —— count = ${count}`
  );

  return (
    <div className="p-4 border-2 border-green-300 rounded bg-green-50">
      <h2 className="font-bold text-green-700 mb-2">
        选择性订阅组件（渲染次数：{selectorRenderCount}）
      </h2>
      <p className="text-sm text-green-600">
        只订阅 count —— 改变 theme 或 user 不会导致重渲染
      </p>
      <p className="text-2xl font-bold text-gray-900 mt-2">{count}</p>
    </div>
  );
}

/* --- 控制面板：触发不同字段的更新 --- */

function ControlPanel(): React.ReactElement {
  const increment = useAppStore((state) => state.increment);
  const toggleTheme = useAppStore((state) => state.toggleTheme);
  const updateUserName = useAppStore((state) => state.updateUserName);
  const theme = useAppStore((state) => state.theme);

  return (
    <div className="p-4 border rounded bg-gray-50 space-y-3">
      <h2 className="font-bold text-gray-800">操作面板</h2>
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={increment}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
        >
          count +1（两个组件都会渲染）
        </button>
        <button
          onClick={toggleTheme}
          className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 text-sm"
        >
          切换 theme = {theme}（只有全量订阅组件渲染）
        </button>
        <button
          onClick={() => updateUserName("李四")}
          className="px-4 py-2 bg-amber-500 text-white rounded hover:bg-amber-600 text-sm"
        >
          改 user.name（只有全量订阅组件渲染）
        </button>
      </div>
      <p className="text-xs text-gray-500">
        打开浏览器控制台查看每次操作触发的渲染日志
      </p>
    </div>
  );
}

function App(): React.ReactElement {
  return (
    <div className="min-h-screen p-8 max-w-2xl mx-auto space-y-4">
      <h1 className="text-xl font-bold text-gray-900">
        Selector 精确订阅 vs 全量订阅
      </h1>
      <FullSubscriptionCounter />
      <SelectorCounter />
      <ControlPanel />
    </div>
  );
}

export default App;