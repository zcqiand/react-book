import { createContext, useState, useContext } from "react";

interface CounterContextType {
  count: number;
  increment: () => void;
}

const CounterContext = createContext<CounterContextType | null>(null);

interface CounterProviderProps {
  children: React.ReactNode;
}

function CounterProvider({ children }: CounterProviderProps): React.ReactElement {
  const [count, setCount] = useState<number>(0);

  const increment = (): void => {
    setCount((prev) => prev + 1);
  };

  return (
    <CounterContext value={{ count, increment }}>
      {children}
    </CounterContext>
  );
}

function useCounter(): CounterContextType {
  const context = useContext(CounterContext);
  if (context === null) {
    throw new Error("useCounter 必须在 CounterProvider 内部使用。");
  }
  return context;
}

let renderCountA = 0;

function CounterDisplay(): React.ReactElement {
  const { count } = useCounter();
  renderCountA += 1;

  console.log(`[CounterDisplay] 第 ${renderCountA} 次渲染，count = ${count}`);

  return (
    <div className="p-4 bg-blue-50 rounded mb-4">
      <p className="text-lg font-semibold">计数器：{count}</p>
      <p className="text-sm text-gray-500">本组件渲染次数：{renderCountA}</p>
    </div>
  );
}

let renderCountB = 0;

function IncrementButton(): React.ReactElement {
  const { increment } = useCounter();
  renderCountB += 1;

  console.log(`[IncrementButton] 第 ${renderCountB} 次渲染（不依赖 count，但被迫重渲染）`);

  return (
    <div className="p-4 bg-green-50 rounded mb-4">
      <button
        onClick={increment}
        className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
      >
        +1
      </button>
      <p className="text-sm text-gray-500 mt-2">
        本组件渲染次数：{renderCountB}（不显示 count，但被迫跟随重渲染）
      </p>
    </div>
  );
}

let renderCountC = 0;

function StaticInfo(): React.ReactElement {
  renderCountC += 1;

  console.log(`[StaticInfo] 第 ${renderCountC} 次渲染（完全不使用 Context）`);

  return (
    <div className="p-4 bg-yellow-50 rounded mb-4">
      <p className="text-gray-700">
        我是纯静态信息卡片，不使用 Context。
      </p>
      <p className="text-sm text-gray-500">本组件渲染次数：{renderCountC}（不受 Context 影响）</p>
    </div>
  );
}

function App(): React.ReactElement {
  return (
    <CounterProvider>
      <div className="max-w-md mx-auto p-8">
        <h1 className="text-xl font-bold mb-4">Context 性能问题演示</h1>
        <p className="text-sm text-gray-600 mb-6">
          打开浏览器控制台查看每次点击按钮时各组件的渲染日志。
          注意 IncrementButton 不显示 count 但仍然重渲染。
        </p>
        <CounterDisplay />
        <IncrementButton />
        <StaticInfo />
      </div>
    </CounterProvider>
  );
}

export default App;