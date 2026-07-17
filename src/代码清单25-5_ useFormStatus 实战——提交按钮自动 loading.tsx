import { useActionState } from "react";
import { useFormStatus } from "react-dom";

interface SubmitState {
  message: string | null;
  error: string | null;
}

async function submitProfile(
  prevState: SubmitState,
  formData: FormData
): Promise<SubmitState> {
  const nickname = (formData.get("nickname") as string).trim();
  const bio = (formData.get("bio") as string).trim();

  await new Promise((resolve) => setTimeout(resolve, 2000));

  if (nickname.length === 0) {
    return { message: null, error: "昵称不能为空" };
  }

  return { message: "个人资料已更新", error: null };
}

// ① 提交按钮是独立组件，内部调用 useFormStatus
function SubmitButton(): React.ReactElement {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full py-2 px-4 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
    >
      {pending && (
        <svg
          className="animate-spin h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {pending ? "保存中..." : "保存个人资料"}
    </button>
  );
}

// ② 表单内部还可以有其他感知组件
function FormHint(): React.ReactElement | null {
  const { pending } = useFormStatus();

  if (!pending) return null;

  return (
    <p className="text-xs text-gray-500 dark:text-gray-400 animate-pulse">
      正在提交，请勿关闭页面...
    </p>
  );
}

function ProfileForm(): React.ReactElement {
  const [state, formAction] = useActionState(submitProfile, {
    message: null,
    error: null,
  });

  return (
    <form action={formAction} className="max-w-md mx-auto p-6 space-y-4">
      <div>
        <label htmlFor="nickname" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          昵称
        </label>
        <input
          id="nickname"
          name="nickname"
          type="text"
          className="mt-1 block w-full rounded border border-gray-300 dark:border-gray-600 px-3 py-2 dark:bg-gray-700 dark:text-white"
        />
      </div>

      <div>
        <label htmlFor="bio" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          个人简介
        </label>
        <textarea
          id="bio"
          name="bio"
          rows={3}
          className="mt-1 block w-full rounded border border-gray-300 dark:border-gray-600 px-3 py-2 dark:bg-gray-700 dark:text-white"
        />
      </div>

      {/* SubmitButton 和 FormHint 都在 form 内部，
          可以直接使用 useFormStatus，无需 Props */}
      <SubmitButton />
      <FormHint />

      {state.error && (
        <p className="text-red-600 dark:text-red-400 text-sm">{state.error}</p>
      )}
      {state.message && (
        <p className="text-green-600 dark:text-green-400 text-sm">{state.message}</p>
      )}
    </form>
  );
}

export default ProfileForm;