import { useOptimistic, useState } from "react";

interface LikeState {
  count: number;
  isLiked: boolean;
}

interface OptimisticLike extends LikeState {
  isOptimistic?: boolean;
}

async function toggleLikeAPI(currentIsLiked: boolean): Promise<LikeState> {
  // 模拟网络请求延迟
  await new Promise((resolve) => setTimeout(resolve, 1500));

  // 模拟偶尔失败
  if (Math.random() < 0.2) {
    throw new Error("操作失败，请重试");
  }

  // 返回服务端的最终状态
  return {
    count: currentIsLiked ? -1 : 1,
    isLiked: !currentIsLiked,
  };
}

function LikeButton(): React.ReactElement {
  const [likeState, setLikeState] = useState<LikeState>({
    count: 42,
    isLiked: false,
  });

  // useOptimistic：第一个参数是"真实状态"，
  // 第二个参数是"如何把真实状态和乐观值合并"
  const [optimisticLikes, addOptimisticLike] = useOptimistic<
    OptimisticLike,
    boolean
  >(likeState, (current, isLiking) => ({
    count: isLiking ? current.count + 1 : current.count - 1,
    isLiked: isLiking,
    isOptimistic: true,
  }));

  async function handleToggle(): Promise<void> {
    const nextIsLiked = !likeState.isLiked;

    // ① 立即显示乐观状态
    addOptimisticLike(nextIsLiked);

    try {
      // ② 发送真实请求
      const result = await toggleLikeAPI(likeState.isLiked);

      // ③ 成功：用服务端返回的真实数据更新状态
      setLikeState((prev) => ({
        count: prev.count + result.count,
        isLiked: result.isLiked,
      }));
    } catch {
      // ④ 失败：不更新 likeState，useOptimistic 会自动回滚
      // 因为 likeState 没变，乐观值会被丢弃
    }
  }

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={handleToggle}
        className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-colors ${
          optimisticLikes.isLiked
            ? "bg-red-50 border-red-300 text-red-600 dark:bg-red-900/30 dark:border-red-700 dark:text-red-400"
            : "bg-white border-gray-300 text-gray-600 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-300"
        }`}
      >
        {optimisticLikes.isLiked ? "♥" : "♡"}
        <span>{optimisticLikes.count}</span>
        {optimisticLikes.isOptimistic && (
          <span className="text-xs opacity-50">提交中...</span>
        )}
      </button>
    </div>
  );
}

export default LikeButton;