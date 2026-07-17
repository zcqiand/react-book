import { useState } from "react";

interface AppProps {}

interface LayoutProps {
  theme: string;
  toggleTheme: () => void;
}

interface SidebarProps {
  theme: string;
  toggleTheme: () => void;
}

interface NavPanelProps {
  theme: string;
  toggleTheme: () => void;
}

interface ThemeButtonProps {
  theme: string;
  onToggleTheme: () => void;
}

function App({}: AppProps) {
  const [theme, setTheme] = useState<string>("light");

  const toggleTheme = (): void => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return <Layout theme={theme} toggleTheme={toggleTheme} />;
}

function Layout({ theme, toggleTheme }: LayoutProps) {
  return (
    <div className="flex min-h-screen">
      <Sidebar theme={theme} toggleTheme={toggleTheme} />
      <main className="flex-1 p-6">
        <p>这里是主内容区域，主题：{theme}</p>
      </main>
    </div>
  );
}

function Sidebar({ theme, toggleTheme }: SidebarProps) {
  return (
    <aside className="w-64 border-r p-4">
      <h2 className="font-bold text-lg mb-4">导航栏</h2>
      <NavPanel theme={theme} toggleTheme={toggleTheme} />
    </aside>
  );
}

function NavPanel({ theme, toggleTheme }: NavPanelProps) {
  return (
    <nav>
      <ul className="space-y-2">
        <li>首页</li>
        <li>文章</li>
        <li>
          <ThemeButton theme={theme} onToggleTheme={toggleTheme} />
        </li>
      </ul>
    </nav>
  );
}

function ThemeButton({ theme, onToggleTheme }: ThemeButtonProps) {
  return (
    <button
      onClick={onToggleTheme}
      className="px-4 py-2 rounded bg-blue-500 text-white hover:bg-blue-600"
    >
      当前主题：{theme}（点击切换）
    </button>
  );
}

export default App;