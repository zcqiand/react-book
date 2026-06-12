// ============================================================
// 模式 A：Actions 模式（React 19）
// 适用场景：表单提交、简单的 CRUD 操作、不需要复杂中间件的场景
// ============================================================

import { useActionState } from "react";

interface TodoState {
  items: string[];
  error: string | null;
}

function TodoFormActions(): React.ReactElement {
  const [state, formAction, isPending] = useActionState(
    async (prevState: TodoState, formData: FormData): Promise<TodoState> => {
      const text = (formData.get("todo") as string).trim();

      if (text.length === 0) {
        return { ...prevState, error: "待办内容不能为空" };
      }

      // 优势一：isPending 由 React 自动管理，不需要手动 useState
      // 优势二：状态转换集中在 action 函数中，不会遗漏
      // 优势三：<form action={formAction}> 自动阻止默认行为
      await new Promise((resolve) => setTimeout(resolve, 500));

      return { items: [...prevState.items, text], error: null };
    },
    { items: [], error: null }
  );

  return (
    <div className="max-w-md mx-auto p-4">
      <form action={formAction} className="flex gap-2">
        <input
          name="todo"
          type="text"
          placeholder="输入待办事项"
          className="flex-1 rounded border border-gray-300 dark:border-gray-600 px-3 py-2 dark:bg-gray-700 dark:text-white"
        />
        <button
          type="submit"
          disabled={isPending}
          className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
        >
          {isPending ? "添加中" : "添加"}
        </button>
      </form>
      {state.error && <p className="text-red-600 text-sm mt-2">{state.error}</p>}
      <ul className="mt-4 space-y-1">
        {state.items.map((item, i) => (
          <li key={i} className="text-gray-700 dark:text-gray-300">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

// ============================================================
// 模式 B：传统 onSubmit + fetch 模式
// 适用场景：需要精细控制请求过程（进度条、取消请求、重试策略）、
//          非 HTML 表单的异步操作（拖拽上传、WebSocket 推送处理）
// ============================================================

import { useState, useCallback, useRef, type FormEvent } from "react";

function TodoFormTraditional(): React.ReactElement {
  const [items, setItems] = useState<string[]>([]);
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const abortRef = useRef<AbortController | null>(null);

  const handleSubmit = useCallback(async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setIsPending(true);
    setProgress(0);

    const formData = new FormData(event.currentTarget);
    const text = (formData.get("todo-traditional") as string).trim();

    if (text.length === 0) {
      setError("待办内容不能为空");
      setIsPending(false);
      return;
    }

    // 传统模式的优势一：可以取消请求
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      // 传统模式的优势二：可以监控上传进度
      // 这在 Actions 模式中不容易做到
      const response = await fetch("/api/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error("添加失败");
      }

      setItems((prev) => [...prev, text]);
      setProgress(100);
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        setError("已取消");
      } else {
        setError("添加失败，请重试");
      }
    } finally {
      setIsPending(false);
      abortRef.current = null;
    }
  }, []);

  function handleCancel(): void {
    abortRef.current?.abort();
  }

  return (
    <div className="max-w-md mx-auto p-4">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          name="todo-traditional"
          type="text"
          placeholder="输入待办事项"
          className="flex-1 rounded border border-gray-300 dark:border-gray-600 px-3 py-2 dark:bg-gray-700 dark:text-white"
        />
        <button
          type="submit"
          disabled={isPending}
          className="px-4 py-2 bg-green-600 text-white rounded disabled:opacity-50"
        >
          {isPending ? "添加中" : "添加"}
        </button>
        {isPending && (
          <button
            type="button"
            onClick={handleCancel}
            className="px-3 py-2 bg-red-500 text-white rounded"
          >
            取消
          </button>
        )}
      </form>
      {error && <p className="text-red-600 text-sm mt-2">{error}</p>}
      <ul className="mt-4 space-y-1">
        {items.map((item, i) => (
          <li key={i} className="text-gray-700 dark:text-gray-300">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

// ============================================================
// 决策指南（总结）
// ============================================================
//
// 使用 Actions 模式的条件（满足任一即可）：
// 1. 表单提交场景（注册、登录、评论、设置保存）
// 2. 不需要取消请求或监控上传进度
// 3. 希望减少样板代码，让状态管理更集中
//
// 使用传统模式的条件（满足任一即可）：
// 1. 需要取消请求（AbortController）
// 2. 需要上传进度条（XMLHttpRequest 或 ReadableStream）
// 3. 异步操作不由表单触发（拖拽上传、WebSocket 消息）
// 4. 需要复杂的重试策略（指数退避、条件重试）
// 5. 需要在请求过程中执行额外逻辑（打点上报、多个并行请求）

export { TodoFormActions, TodoFormTraditional };