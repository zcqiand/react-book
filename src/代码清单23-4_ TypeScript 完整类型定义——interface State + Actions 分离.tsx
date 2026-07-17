import * as React from "react";
import { create } from "zustand";

/* --- 第一步：定义 State 类型（数据） --- */

interface TodoState {
  items: TodoItem[];
  filter: "all" | "active" | "completed";
  nextId: number;
}

interface TodoItem {
  id: number;
  text: string;
  completed: boolean;
  createdAt: number;
}

/* --- 第二步：定义 Actions 类型（操作） --- */

interface TodoActions {
  addTodo: (text: string) => void;
  toggleTodo: (id: number) => void;
  removeTodo: (id: number) => void;
  setFilter: (filter: "all" | "active" | "completed") => void;
  clearCompleted: () => void;
}

/* --- 第三步：组合完整 Store 类型 --- */

type TodoStore = TodoState & TodoActions;

/* --- 第四步：创建 store，set 的参数类型由 TS 自动推断 --- */

const useTodoStore = create<TodoStore>((set) => ({
  items: [],
  filter: "all",
  nextId: 1,

  addTodo: (text: string) =>
    set((state) => ({
      items: [
        ...state.items,
        {
          id: state.nextId,
          text,
          completed: false,
          createdAt: Date.now(),
        },
      ],
      nextId: state.nextId + 1,
    })),

  toggleTodo: (id: number) =>
    set((state) => ({
      items: state.items.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      ),
    })),

  removeTodo: (id: number) =>
    set((state) => ({
      items: state.items.filter((item) => item.id !== id),
    })),

  setFilter: (filter: "all" | "active" | "completed") => set({ filter }),

  clearCompleted: () =>
    set((state) => ({
      items: state.items.filter((item) => !item.completed),
    })),
}));

/* --- 辅助函数：根据 filter 筛选 items --- */

function getFilteredItems(
  items: TodoItem[],
  filter: "all" | "active" | "completed"
): TodoItem[] {
  if (filter === "active") {
    return items.filter((item) => !item.completed);
  }
  if (filter === "completed") {
    return items.filter((item) => item.completed);
  }
  return items;
}

/* --- 组件：输入框和添加按钮 --- */

function TodoInput(): React.ReactElement {
  const addTodo = useTodoStore((state) => state.addTodo);
  const [inputValue, setInputValue] = React.useState<string>("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (trimmed.length > 0) {
      addTodo(trimmed);
      setInputValue("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="输入待办事项..."
        className="flex-1 px-3 py-2 border rounded text-gray-900 dark:text-white dark:border-gray-600 dark:bg-gray-700"
      />
      <button
        type="submit"
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        添加
      </button>
    </form>
  );
}

/* --- 组件：单个待办项 --- */

function TodoItemRow({ item }: { item: TodoItem }): React.ReactElement {
  const toggleTodo = useTodoStore((state) => state.toggleTodo);
  const removeTodo = useTodoStore((state) => state.removeTodo);

  return (
    <li className="flex items-center gap-2 py-2 border-b last:border-b-0">
      <input
        type="checkbox"
        checked={item.completed}
        onChange={() => toggleTodo(item.id)}
        className="w-4 h-4"
      />
      <span
        className={`flex-1 ${
          item.completed
            ? "line-through text-gray-400"
            : "text-gray-900 dark:text-white"
        }`}
      >
        {item.text}
      </span>
      <button
        onClick={() => removeTodo(item.id)}
        className="text-red-500 hover:text-red-700 text-sm"
      >
        删除
      </button>
    </li>
  );
}

/* --- 组件：筛选栏 --- */

function FilterBar(): React.ReactElement {
  const filter = useTodoStore((state) => state.filter);
  const setFilter = useTodoStore((state) => state.setFilter);
  const items = useTodoStore((state) => state.items);
  const clearCompleted = useTodoStore((state) => state.clearCompleted);

  const activeCount = items.filter((item) => !item.completed).length;
  const completedCount = items.filter((item) => item.completed).length;

  const filters: Array<"all" | "active" | "completed"> = [
    "all",
    "active",
    "completed",
  ];

  return (
    <div className="flex items-center justify-between py-2 text-sm">
      <span className="text-gray-500">
        {activeCount} 项待完成
      </span>
      <div className="flex gap-1">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1 rounded ${
              filter === f
                ? "bg-blue-500 text-white"
                : "text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
            }`}
          >
            {f === "all" ? "全部" : f === "active" ? "未完成" : "已完成"}
          </button>
        ))}
      </div>
      {completedCount > 0 && (
        <button
          onClick={clearCompleted}
          className="text-red-500 hover:text-red-700"
        >
          清除已完成（{completedCount}）
        </button>
      )}
    </div>
  );
}

/* --- 主应用 --- */

function App(): React.ReactElement {
  const items = useTodoStore((state) => state.items);
  const filter = useTodoStore((state) => state.filter);
  const filteredItems = getFilteredItems(items, filter);

  return (
    <div className="min-h-screen p-8 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        待办事项（TypeScript 类型示范）
      </h1>
      <TodoInput />
      {items.length > 0 && <FilterBar />}
      <ul className="bg-white dark:bg-gray-800 rounded shadow">
        {filteredItems.map((item) => (
          <TodoItemRow key={item.id} item={item} />
        ))}
        {filteredItems.length === 0 && (
          <li className="py-4 text-center text-gray-400">
            {filter === "all" ? "暂无待办事项，添加一个吧" : "没有匹配的项目"}
          </li>
        )}
      </ul>
    </div>
  );
}

export default App;