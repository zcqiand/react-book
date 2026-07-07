import { createContext, useState, useContext } from "react";

interface ThemeContextType {
  theme: "light" | "dark";
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | null>(null);

interface ThemeProviderProps {
  children: React.ReactNode;
}

function ThemeProvider({ children }: ThemeProviderProps): React.ReactElement {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  const toggleTheme = (): void => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext value={{ theme, toggleTheme }}>
      <div className={theme === "dark" ? "dark" : ""}>
        {children}
      </div>
    </ThemeContext>
  );
}

function useTheme(): ThemeContextType {
  const context = useContext(ThemeContext);
  if (context === null) {
    throw new Error("useTheme 必须在 ThemeProvider 内部使用。");
  }
  return context;
}

function Navbar(): React.ReactElement {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="bg-white dark:bg-gray-900 shadow p-4 flex justify-between items-center">
      <h1 className="text-lg font-bold text-gray-900 dark:text-white">
        我的博客
      </h1>
      <button
        onClick={toggleTheme}
        className="px-3 py-1 rounded text-sm bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600"
        aria-label={`当前主题：${theme}，点击切换`}
      >
        {theme === "light" ? " 暗色模式" : " 亮色模式"}
      </button>
    </nav>
  );
}

interface ArticleCardProps {
  title: string;
  summary: string;
  author: string;
  date: string;
}

function ArticleCard({ title, summary, author, date }: ArticleCardProps): React.ReactElement {
  return (
    <article className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-4">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
        {title}
      </h2>
      <p className="text-gray-600 dark:text-gray-300 mb-4">{summary}</p>
      <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400">
        <span>{author}</span>
        <time>{date}</time>
      </div>
    </article>
  );
}

function ArticleList(): React.ReactElement {
  const articles: Array<ArticleCardProps> = [
    {
      title: "React Context 深入理解",
      summary: "Context 是 React 内置的跨层级数据传递方案，适合管理主题、语言等低频变化的全局数据。",
      author: "张三",
      date: "2026-06-10",
    },
    {
      title: "TypeScript 泛型实战技巧",
      summary: "掌握泛型可以让你写出更灵活、更安全的组件接口，本文从实际场景出发讲解常见泛型模式。",
      author: "李四",
      date: "2026-06-09",
    },
    {
      title: "Tailwind CSS 暗色模式配置",
      summary: "通过 dark: 前缀和 class 策略，可以轻松实现亮色/暗色主题切换，无需额外 CSS 文件。",
      author: "王五",
      date: "2026-06-08",
    },
  ];

  return (
    <div className="max-w-2xl mx-auto p-6">
      {articles.map((article) => (
        <ArticleCard key={article.title} {...article} />
      ))}
    </div>
  );
}

function Footer(): React.ReactElement {
  return (
    <footer className="bg-gray-100 dark:bg-gray-900 text-center py-4 text-sm text-gray-500 dark:text-gray-400 border-t dark:border-gray-700">
      &copy; 2026 我的博客 &middot; 使用 React 19 + Tailwind CSS 4.x 构建
    </footer>
  );
}

function App(): React.ReactElement {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 flex flex-col">
        <Navbar />
        <main className="flex-1">
          <ArticleList />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;