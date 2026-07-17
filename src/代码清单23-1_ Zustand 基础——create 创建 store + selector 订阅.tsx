import * as React from "react";
import { create } from "zustand";

interface CountState {
  count: number;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
}

const useCountStore = create<CountState>((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  reset: () => set({ count: 0 }),
}));

function CountDisplay(): React.ReactElement {
  const count = useCountStore((state) => state.count);

  return (
    <div className="text-center">
      <p className="text-6xl font-bold text-gray-900 dark:text-white">{count}</p>
    </div>
  );
}

function IncrementButton(): React.ReactElement {
  const increment = useCountStore((state) => state.increment);

  return (
    <button
      onClick={increment}
      className="px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
    >
      +1
    </button>
  );
}

function DecrementButton(): React.ReactElement {
  const decrement = useCountStore((state) => state.decrement);

  return (
    <button
      onClick={decrement}
      className="px-6 py-2 bg-orange-500 text-white rounded hover:bg-orange-600 transition-colors"
    >
      -1
    </button>
  );
}

function ResetButton(): React.ReactElement {
  const reset = useCountStore((state) => state.reset);

  return (
    <button
      onClick={reset}
      className="px-6 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors"
    >
      重置
    </button>
  );
}

function App(): React.ReactElement {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
        Zustand 计数器
      </h1>
      <CountDisplay />
      <div className="flex gap-3">
        <DecrementButton />
        <ResetButton />
        <IncrementButton />
      </div>
    </div>
  );
}

export default App;