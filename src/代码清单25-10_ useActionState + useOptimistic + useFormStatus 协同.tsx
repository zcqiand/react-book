import { useActionState, useOptimistic, useState } from "react";
import { useFormStatus } from "react-dom";

interface Comment {
  id: string;
  author: string;
  content: string;
  createdAt: string;
}

interface CommentFormState {
  error: string | null;
}

const initialComments: Comment[] = [
  {
    id: "1",
    author: "张三",
    content: "这篇文章写得很好，特别是错误边界那一章。",
    createdAt: "2026-06-10T10:30:00Z",
  },
  {
    id: "2",
    author: "李四",
    content: "请问 useActionState 和 useReducer 有什么区别？",
    createdAt: "2026-06-10T11:15:00Z",
  },
];

function SubmitCommentButton(): React.ReactElement {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {pending ? "发表中..." : "发表评论"}
    </button>
  );
}

function CommentList(): React.ReactElement {
  const [comments, setComments] = useState<Comment[]>(initialComments);

  // 乐观评论列表
  const [optimisticComments, addOptimisticComment] = useOptimistic<
    Comment[],
    Comment
  >(comments, (current, newComment) => [...current, newComment]);

  // ① formAction 作为中间层，同时处理乐观更新和状态管理
  async function formAction(
    prevState: CommentFormState,
    formData: FormData
  ): Promise<CommentFormState> {
    const content = (formData.get("content") as string).trim();
    const author = (formData.get("author") as string) || "匿名用户";

    const optimisticComment: Comment = {
      id: `temp-${Date.now()}`,
      author,
      content,
      createdAt: new Date().toISOString(),
    };

    // ② 立即添加乐观评论
    addOptimisticComment(optimisticComment);

    // 模拟异步请求
    await new Promise((resolve) => setTimeout(resolve, 1500));

    if (content.length === 0) {
      return { error: "评论内容不能为空" };
    }

    if (content.length > 500) {
      return { error: "评论不能超过500个字符" };
    }

    // 模拟偶尔失败
    if (Math.random() < 0.15) {
      return { error: "网络异常，请重试" };
    }

    // ③ 成功：用真实评论更新列表（id 替换为服务端返回值）
    setComments((prev) => [
      ...prev,
      {
        ...optimisticComment,
        id: `server-${Date.now()}`,
      },
    ]);

    return { error: null };
  }

  // ④ useActionState 的 dispatchAction 绑定到 <form action>
  // React 自动包裹 Transition，useFormStatus 自动感知 pending 状态
  const [formState, dispatchAction] = useActionState(formAction, {
    error: null,
  });

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-6">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white">
        评论 ({optimisticComments.length})
      </h2>

      {/* 评论列表 */}
      <div className="space-y-4">
        {optimisticComments.map((comment, index) => (
          <div
            key={comment.id}
            className={`p-4 rounded-lg border ${
              comment.id.startsWith("temp-")
                ? "bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 opacity-80"
                : "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700"
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium text-gray-900 dark:text-white">
                {comment.author}
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {comment.id.startsWith("temp-") ? "提交中..." : comment.createdAt}
              </span>
            </div>
            <p className="text-gray-700 dark:text-gray-300">{comment.content}</p>
          </div>
        ))}
      </div>

      {/* 评论表单 */}
      <form action={dispatchAction} className="space-y-3 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
        <div>
          <label htmlFor="comment-author" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            昵称（可选）
          </label>
          <input
            id="comment-author"
            name="author"
            type="text"
            placeholder="匿名用户"
            className="mt-1 block w-full rounded border border-gray-300 dark:border-gray-600 px-3 py-2 dark:bg-gray-700 dark:text-white"
          />
        </div>

        <div>
          <label htmlFor="comment-content" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            评论内容
          </label>
          <textarea
            id="comment-content"
            name="content"
            rows={3}
            required
            className="mt-1 block w-full rounded border border-gray-300 dark:border-gray-600 px-3 py-2 dark:bg-gray-700 dark:text-white"
          />
        </div>

        <div className="flex items-center justify-between">
          <SubmitCommentButton />
          {formState.error && (
            <p className="text-red-600 dark:text-red-400 text-sm">{formState.error}</p>
          )}
        </div>
      </form>
    </div>
  );
}

export default CommentList;