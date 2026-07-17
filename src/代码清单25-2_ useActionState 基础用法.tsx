import { useActionState } from "react";

interface FormState {
  message: string | null;
  error: string | null;
}

async function submitForm(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const username = formData.get("username") as string;

  // 模拟异步请求
  await new Promise((resolve) => setTimeout(resolve, 1000));

  if (username.length < 2) {
    return { message: null, error: "用户名至少需要2个字符" };
  }

  return { message: `欢迎，${username}！`, error: null };
}

function SimpleForm(): React.ReactElement {
  const [state, formAction, isPending] = useActionState(submitForm, {
    message: null,
    error: null,
  });

  return (
    <form action={formAction} className="max-w-md mx-auto p-6 space-y-4">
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

      <button
        type="submit"
        disabled={isPending}
        className="w-full py-2 px-4 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isPending ? "提交中..." : "提交"}
      </button>

      {state.error && (
        <p className="text-red-600 dark:text-red-400 text-sm">{state.error}</p>
      )}
      {state.message && (
        <p className="text-green-600 dark:text-green-400 text-sm">{state.message}</p>
      )}
    </form>
  );
}

export default SimpleForm;