import { useState, type FormEvent } from "react";

interface RegisterFormState {
  isPending: boolean;
  result: { success: boolean; message: string } | null;
  error: string | null;
}

function RegisterForm(): React.ReactElement {
  const [formState, setFormState] = useState<RegisterFormState>({
    isPending: false,
    result: null,
    error: null,
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const username = formData.get("username") as string;
    const email = formData.get("email") as string;

    // ① 开始提交：清空上一次的结果和错误，设置 isPending
    setFormState({
      isPending: true,
      result: null,
      error: null,
    });

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        // ② 失败：关闭 isPending，设置 error
        setFormState({
          isPending: false,
          result: null,
          error: errorData.message ?? "注册失败，请重试",
        });
        return;
      }

      const data = await response.json();
      // ③ 成功：关闭 isPending，设置 result
      setFormState({
        isPending: false,
        result: { success: true, message: data.message },
        error: null,
      });
    } catch {
      // ④ 网络异常：关闭 isPending，设置 error
      setFormState({
        isPending: false,
        result: null,
        error: "网络异常，请检查连接后重试",
      });
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-6 space-y-4">
      <div>
        <label htmlFor="username" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          用户名
        </label>
        <input
          id="username"
          name="username"
          type="text"
          required
          className="mt-1 block w-full rounded border border-gray-300 dark:border-gray-600 px-3 py-2 dark:bg-gray-700 dark:text-white"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          邮箱
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="mt-1 block w-full rounded border border-gray-300 dark:border-gray-600 px-3 py-2 dark:bg-gray-700 dark:text-white"
        />
      </div>

      {/* 提交按钮需要手动绑定 disabled */}
      <button
        type="submit"
        disabled={formState.isPending}
        className="w-full py-2 px-4 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {formState.isPending ? "提交中..." : "注册"}
      </button>

      {/* 手动判断显示错误还是结果 */}
      {formState.error && (
        <p className="text-red-600 dark:text-red-400 text-sm">{formState.error}</p>
      )}
      {formState.result && (
        <p className="text-green-600 dark:text-green-400 text-sm">{formState.result.message}</p>
      )}
    </form>
  );
}

export default RegisterForm;