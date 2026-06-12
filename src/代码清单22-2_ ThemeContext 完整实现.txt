import { createContext, useState, useContext } from "react";

interface ThemeContextType {
  theme: "light" | "dark";
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | null>(null);

interface ThemeProviderProps {
  children: React.ReactNode;
}

function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  const toggleTheme = (): void => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext>
  );
}

function useTheme(): ThemeContextType {
  const context = useContext(ThemeContext);

  if (context === null) {
    throw new Error(
      "useTheme 必须在 ThemeProvider 内部使用。" +
        "请检查组件树是否被 <ThemeProvider> 包裹。"
    );
  }

  return context;
}

function ThemeToggleButton(): React.ReactElement {
  const { theme, toggleTheme } = useTheme();

  const buttonStyle =
    theme === "dark"
      ? "bg-gray-800 text-white hover:bg-gray-700"
      : "bg-blue-500 text-white hover:bg-blue-600";

  return (
    <button
      onClick={toggleTheme}
      className={`px-4 py-2 rounded ${buttonStyle}`}
    >
      切换为{theme === "light" ? "暗色" : "亮色"}模式
    </button>
  );
}

function ThemeStatus(): React.ReactElement {
  const { theme } = useTheme();

  return (
    <p className="text-sm text-gray-600">
      当前主题：<span className="font-semibold">{theme}</span>
    </p>
  );
}

function App(): React.ReactElement {
  return (
    <ThemeProvider>
      <div className="min-h-screen p-8 flex flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-bold">ThemeContext 示例</h1>
        <ThemeStatus />
        <ThemeToggleButton />
      </div>
    </ThemeProvider>
  );
}

export default App;