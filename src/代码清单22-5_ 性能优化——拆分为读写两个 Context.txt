import { createContext, useState, useContext, useCallback } from "react";

interface ThemeStateContextType {
  theme: "light" | "dark";
}

interface ThemeDispatchContextType {
  toggleTheme: () => void;
}

const ThemeStateContext = createContext<ThemeStateContextType | null>(null);
const ThemeDispatchContext = createContext<ThemeDispatchContextType | null>(null);

interface ThemeProviderProps {
  children: React.ReactNode;
}

function ThemeProvider({ children }: ThemeProviderProps): React.ReactElement {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  const toggleTheme = useCallback((): void => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }, []);

  return (
    <ThemeStateContext value={{ theme }}>
      <ThemeDispatchContext value={{ toggleTheme }}>
        <div className={theme === "dark" ? "dark" : ""}>
          {children}
        </div>
      </ThemeDispatchContext>
    </ThemeStateContext>
  );
}

function useThemeState(): ThemeStateContextType {
  const context = useContext(ThemeStateContext);
  if (context === null) {
    throw new Error("useThemeState 必须在 ThemeProvider 内部使用。");
  }
  return context;
}

function useThemeDispatch(): ThemeDispatchContextType {
  const context = useContext(ThemeDispatchContext);
  if (context === null) {
    throw new Error("useThemeDispatch 必须在 ThemeProvider 内部使用。");
  }
  return context;
}

let themeLabelRenders = 0;

function ThemeLabel(): React.ReactElement {
  const { theme } = useThemeState();
  themeLabelRenders += 1;
  console.log(`[ThemeLabel] 第 ${themeLabelRenders} 次渲染`);

  return (
    <div className="p-4 bg-blue-50 dark:bg-blue-900 rounded mb-4">
      <p className="font-semibold text-gray-900 dark:text-white">
        当前主题：{theme}
      </p>
      <p className="text-sm text-gray-500 dark:text-gray-400">
        渲染次数：{themeLabelRenders}
      </p>
    </div>
  );
}

let toggleButtonRenders = 0;

function ToggleButton(): React.ReactElement {
  const { toggleTheme } = useThemeDispatch();
  toggleButtonRenders += 1;
  console.log(`[ToggleButton] 第 ${toggleButtonRenders} 次渲染（优化后：切换 theme 不触发重渲染）`);

  return (
    <div className="p-4 bg-green-50 dark:bg-green-900 rounded mb-4">
      <button
        onClick={toggleTheme}
        className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
      >
        切换主题
      </button>
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
        渲染次数：{toggleButtonRenders}（只订阅 dispatch，不因 theme 变化重渲染）
      </p>
    </div>
  );
}

let headerRenders = 0;

function HeaderBar(): React.ReactElement {
  const { theme } = useThemeState();
  const { toggleTheme } = useThemeDispatch();
  headerRenders += 1;
  console.log(`[HeaderBar] 第 ${headerRenders} 次渲染（同时订阅两个 Context）`);

  return (
    <header className="bg-white dark:bg-gray-800 shadow p-4 flex justify-between items-center mb-6">
      <h1 className="text-lg font-bold text-gray-900 dark:text-white">
        读写拆分 Context 示例
      </h1>
      <button
        onClick={toggleTheme}
        className="text-sm px-3 py-1 rounded bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200"
      >
        {theme === "light" ? " 暗色" : " 亮色"}
      </button>
    </header>
  );
}

function App(): React.ReactElement {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100">
        <HeaderBar />
        <div className="max-w-md mx-auto p-4">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            打开浏览器控制台查看渲染日志。对比代码清单22-4：
            ToggleButton 的渲染次数始终为 1，不会随主题切换而增加。
          </p>
          <ThemeLabel />
          <ToggleButton />
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App;