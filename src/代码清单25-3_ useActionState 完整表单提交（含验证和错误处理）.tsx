import { useActionState } from "react";

interface RegisterState {
  success: boolean;
  message: string;
  errors: Record<string, string>;
}

async function registerUser(
  prevState: RegisterState,
  formData: FormData
): Promise<RegisterState> {
  // ① 前端校验：在发送请求前先检查
  const username = (formData.get("username") as string).trim();
  const email = (formData.get("email") as string).trim();
  const password = formData.get("password") as string;

  const clientErrors: Record<string, string> = {};

  if (username.length < 2) {
    clientErrors.username = "用户名至少需要2个字符";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    clientErrors.email = "请输入有效的邮箱地址";
  }
  if (password.length < 8) {
    clientErrors.password = "密码至少需要8个字符";
  }

  if (Object.keys(clientErrors).length > 0) {
    return { success: false, message: "请检查表单填写", errors: clientErrors };
  }

  // ② 发送请求
  try {
    const response = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, email, password }),
    });

    const data = await response.json();

    // ③ 服务端返回验证错误（如用户名已存在）
    if (!response.ok) {
      return {
        success: false,
        message: data.message ?? "注册失败",
        errors: data.errors ?? {},
      };
    }

    // ④ 注册成功
    return {
      success: true,
      message: data.message ?? "注册成功！即将跳转...",
      errors: {},
    };
  } catch {
    // ⑤ 网络异常
    return {
      success: false,
      message: "网络异常，请检查连接后重试",
      errors: {},
    };
  }
}

function RegisterForm(): React.ReactElement {
  const [state, formAction, isPending] = useActionState(registerUser, {
    success: false,
    message: "",
    errors: {},
  });

  return (
    <form action={formAction} className="max-w-md mx-auto p-6 space-y-4">
      <div>
        <label htmlFor="reg-username" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          用户名
        </label>
        <input
          id="reg-username"
          name="username"
          type="text"
          required
          className="mt-1 block w-full rounded border border-gray-300 dark:border-gray-600 px-3 py-2 dark:bg-gray-700 dark:text-white"
        />
        {state.errors.username && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">
            {state.errors.username}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="reg-email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          邮箱
        </label>
        <input
          id="reg-email"
          name="email"
          type="email"
          required
          className="mt-1 block w-full rounded border border-gray-300 dark:border-gray-600 px-3 py-2 dark:bg-gray-700 dark:text-white"
        />
        {state.errors.email && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">
            {state.errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="reg-password" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          密码
        </label>
        <input
          id="reg-password"
          name="password"
          type="password"
          required
          className="mt-1 block w-full rounded border border-gray-300 dark:border-gray-600 px-3 py-2 dark:bg-gray-700 dark:text-white"
        />
        {state.errors.password && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">
            {state.errors.password}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full py-2 px-4 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isPending ? "注册中..." : "注册"}
      </button>

      {state.message && (
        <p
          className={`text-sm ${
            state.success
              ? "text-green-600 dark:text-green-400"
              : "text-red-600 dark:text-red-400"
          }`}
        >
          {state.message}
        </p>
      )}
    </form>
  );
}

export default RegisterForm;