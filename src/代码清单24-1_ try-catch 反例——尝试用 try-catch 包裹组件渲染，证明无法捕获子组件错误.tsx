import * as React from "react";

/* ===================================================
   一个故意在渲染阶段抛出错误的组件
   模拟真实场景中因数据异常导致崩溃的子组件
   =================================================== */

interface UserProfile {
  name: string;
  avatarUrl: string | null;
}

function UserAvatar({ user }: { user: UserProfile | null }): React.ReactElement {
  // 模拟一个常见错误：没做 null 检查就直接访问属性
  // 当 user 为 null 时，user.name 会抛出 TypeError
  return (
    <div className="flex items-center gap-3 p-4 bg-gray-100 dark:bg-gray-700 rounded">
      <img
        src={user.avatarUrl ?? "/default-avatar.png"}
        alt={user.name}
        className="w-12 h-12 rounded-full"
      />
      <span className="text-gray-900 dark:text-white font-medium">
        {user.name}
      </span>
    </div>
  );
}

/* ===================================================
   尝试用 try-catch 包裹子组件——这个方案会失败
   因为 React 的渲染是异步调度的，错误不会冒泡到 try-catch
   =================================================== */

function TryCatchWrapper(): React.ReactElement {
  let caught = false;

  try {
    // 看起来合理，但实际上无法捕获 UserAvatar 中的错误
    // React 在 render（渲染）阶段执行渲染，错误发生在 React 内部
    // reconcile（协调/调和）主要指新虚拟 DOM 树与旧树的 diff 计算过程
    // try-catch 只能捕获同步调用栈中的错误
    return (
      <div className="p-6 bg-white dark:bg-gray-800 rounded shadow">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
          用户信息
        </h2>
        <UserAvatar user={null} />
      </div>
    );
  } catch (error: unknown) {
    // 这段 catch 永远不会执行！
    caught = true;
    const message =
      error instanceof Error ? error.message : "未知错误";
    return (
      <div className="p-6 bg-red-50 dark:bg-red-900/20 rounded border border-red-200 dark:border-red-800">
        <p className="text-red-700 dark:text-red-300">
          try-catch 捕获到了错误：{message}
        </p>
      </div>
    );
  } finally {
    // 在控制台记录 catch 是否被执行
    console.log(
      `[TryCatchWrapper] try-catch 的 catch 分支${caught ? "" : "没有"}被执行`
    );
  }
}

/* ===================================================
   对比：事件处理函数中的 try-catch 是可以工作的
   因为事件处理函数在同步调用栈中执行
   =================================================== */

function EventTryCatchDemo(): React.ReactElement {
  const [result, setResult] = React.useState<string>("等待操作...");

  const handleClick = (): void => {
    try {
      // 事件处理函数中的 try-catch 完全有效
      // 因为这段代码在同步调用栈中执行
      const data: null = null as unknown as string;
      const length: number = (data as unknown as string).length;
      setResult(`操作成功：length = ${length}`);
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : "未知错误";
      setResult(`事件处理中 try-catch 成功捕获：${message}`);
      console.log(
        `[EventTryCatchDemo] 事件处理函数中的 try-catch 成功捕获：${message}`
      );
    }
  };

  return (
    <div className="p-4 border-2 border-blue-300 rounded bg-blue-50/50">
      <h3 className="font-bold text-blue-700 mb-2">
        对比：事件处理中的 try-catch（可以工作）
      </h3>
      <p className="text-sm text-blue-600 mb-3">
        事件处理函数运行在同步调用栈中，try-catch 能正常捕获
      </p>
      <button
        onClick={handleClick}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
      >
        触发事件中的错误
      </button>
      <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">
        {result}
      </p>
    </div>
  );
}

/* ===================================================
   主应用
   =================================================== */

function App(): React.ReactElement {
  return (
    <div className="min-h-screen p-8 max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
        try-catch 为什么捕获不了组件渲染错误？
      </h1>

      <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded border border-yellow-200 dark:border-yellow-800">
        <p className="text-sm text-yellow-800 dark:text-yellow-200">
          注意：运行此示例时，TryCatchWrapper 中的 UserAvatar 会抛出错误，
          但 try-catch 无法捕获它。错误会冒泡到 React 内部，
          在开发模式下你会看到 React 的错误覆盖层（Error Overlay）。
          打开浏览器控制台查看日志。
        </p>
      </div>

      <TryCatchWrapper />

      <EventTryCatchDemo />

      <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded">
        <h3 className="font-bold text-gray-900 dark:text-white mb-2">
          结论
        </h3>
        <ul className="text-sm text-gray-700 dark:text-gray-300 space-y-1 list-disc list-inside">
          <li>
            <strong>try-catch 能捕获：</strong>
            事件处理函数、useEffect 回调、setTimeout/setInterval、
            普通函数调用中的同步错误
          </li>
          <li>
            <strong>try-catch 不能捕获：</strong>
            组件渲染阶段（return JSX）中子组件抛出的错误，
            因为 React 的渲染是通过调度器异步执行的，
            错误发生在 React 内部的调用栈中，外层 try-catch 感知不到
          </li>
          <li>
            <strong>解决方案：</strong>
            使用 React 的 Error Boundary（错误边界）组件来捕获渲染阶段的错误
          </li>
        </ul>
      </div>
    </div>
  );
}

export default App;