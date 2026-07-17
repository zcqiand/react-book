import { createContext, useState, useContext } from "react";

interface InputContextType {
  searchText: string;
  setSearchText: (text: string) => void;
}

const InputContext = createContext<InputContextType | null>(null);

interface InputProviderProps {
  children: React.ReactNode;
}

function InputProvider({ children }: InputProviderProps): React.ReactElement {
  const [searchText, setSearchText] = useState<string>("");

  return (
    <InputContext value={{ searchText, setSearchText }}>
      {children}
    </InputContext>
  );
}

function useInputContext(): InputContextType {
  const context = useContext(InputContext);
  if (context === null) {
    throw new Error("useInputContext 必须在 InputProvider 内部使用。");
  }
  return context;
}

function SearchBox(): React.ReactElement {
  const { searchText, setSearchText } = useInputContext();

  return (
    <div className="p-4 bg-white dark:bg-gray-800 rounded shadow mb-4">
      <label htmlFor="search" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
        搜索框（输入时观察控制台日志）
      </label>
      <input
        id="search"
        type="text"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        className="w-full px-3 py-2 border rounded text-gray-900 dark:text-white dark:border-gray-600 dark:bg-gray-700"
        placeholder="快速输入文字体验卡顿..."
      />
    </div>
  );
}

let sidebarRenders = 0;

function Sidebar(): React.ReactElement {
  const { searchText } = useInputContext();
  sidebarRenders += 1;
  console.log(`[Sidebar] 第 ${sidebarRenders} 次渲染，searchText = "${searchText}"`);

  return (
    <aside className="p-4 bg-gray-100 dark:bg-gray-800 rounded shadow mb-4">
      <h2 className="font-bold text-gray-900 dark:text-white mb-2">侧边栏</h2>
      <p className="text-sm text-gray-600 dark:text-gray-400">
        我和搜索毫无关系，但每次输入都会重渲染。
      </p>
      <p className="text-sm text-gray-500">渲染次数：{sidebarRenders}</p>
    </aside>
  );
}

let resultsRenders = 0;

function SearchResults(): React.ReactElement {
  const { searchText } = useInputContext();
  resultsRenders += 1;
  console.log(`[SearchResults] 第 ${resultsRenders} 次渲染，searchText = "${searchText}"`);

  const sampleItems: string[] = [
    "React 入门教程",
    "React Hooks 详解",
    "React Router 实战",
    "TypeScript 基础",
    "TypeScript 高级类型",
    "Tailwind CSS 指南",
    "Vite 项目配置",
    "Zustand 状态管理",
  ];

  const filtered = searchText.length > 0
    ? sampleItems.filter((item) =>
        item.toLowerCase().includes(searchText.toLowerCase())
      )
    : sampleItems;

  return (
    <div className="p-4 bg-white dark:bg-gray-800 rounded shadow mb-4">
      <h2 className="font-bold text-gray-900 dark:text-white mb-2">
        搜索结果（{filtered.length} 条）
      </h2>
      <ul className="space-y-1">
        {filtered.map((item) => (
          <li key={item} className="text-sm text-gray-700 dark:text-gray-300">
            {item}
          </li>
        ))}
        {filtered.length === 0 && (
          <li className="text-sm text-gray-400">没有匹配结果</li>
        )}
      </ul>
      <p className="text-sm text-gray-500 mt-3">渲染次数：{resultsRenders}</p>
    </div>
  );
}

let statsRenders = 0;

function StatsPanel(): React.ReactElement {
  const { searchText } = useInputContext();
  statsRenders += 1;
  console.log(`[StatsPanel] 第 ${statsRenders} 次渲染（完全不关心搜索内容）`);

  return (
    <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded shadow">
      <h2 className="font-bold text-gray-900 dark:text-white mb-2">统计面板</h2>
      <p className="text-sm text-gray-600 dark:text-gray-400">
        总文章数：8 篇
      </p>
      <p className="text-sm text-gray-600 dark:text-gray-400">
        搜索关键词长度：{searchText.length}
      </p>
      <p className="text-sm text-gray-500 mt-2">渲染次数：{statsRenders}</p>
    </div>
  );
}

function App(): React.ReactElement {
  return (
    <InputProvider>
      <div className="max-w-3xl mx-auto p-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          反例：Context 管理高频输入状态
        </h1>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
          在搜索框中快速输入文字，打开浏览器控制台观察：
          每输入一个字符，所有消费 InputContext 的组件都重渲染一次。
          在真实大型页面中，这会导致输入明显卡顿。
        </p>
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2">
            <SearchBox />
          </div>
          <div>
            <SearchResults />
          </div>
          <div>
            <Sidebar />
            <StatsPanel />
          </div>
        </div>
        <div className="mt-6 p-4 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded">
          <p className="text-sm text-red-800 dark:text-red-300 font-semibold">
            正确做法：对于搜索框这类高频更新的状态，应该使用组件内部的 useState 管理，
            或使用 Zustand 的 selector 选择性订阅，而不是 Context。
            Context 适合低频变化的全局数据（主题、语言、认证状态）。
          </p>
        </div>
      </div>
    </InputProvider>
  );
}

export default App;