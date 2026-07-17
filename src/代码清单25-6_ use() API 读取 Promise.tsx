import { use, Suspense } from "react";

// ① 在组件外部创建 Promise（模拟数据获取）
function fetchUserProfile(userId: string): Promise<{
  id: string;
  name: string;
  email: string;
  role: string;
}> {
  return fetch(`/api/users/${userId}`).then((response) => {
    if (!response.ok) {
      throw new Error(`请求失败: ${response.status}`);
    }
    return response.json();
  });
}

// ② 在组件内部使用 use() 读取 Promise
function UserProfile({
  userPromise,
}: {
  userPromise: Promise<{
    id: string;
    name: string;
    email: string;
    role: string;
  }>;
}): React.ReactElement {
  // use() 在渲染中"同步"获取 Promise 的值
  // 如果 Promise 未 resolved，组件会挂起，触发最近的 Suspense
  const user = use(userPromise);

  return (
    <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow space-y-3">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white">
        {user.name}
      </h2>
      <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
        <p>邮箱：{user.email}</p>
        <p>角色：{user.role}</p>
        <p>ID：{user.id}</p>
      </div>
    </div>
  );
}

// ③ Suspense 边界：挂起时显示的 fallback
function UserLoading(): React.ReactElement {
  return (
    <div className="p-6 bg-gray-100 dark:bg-gray-700 rounded-lg animate-pulse space-y-3">
      <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-1/3" />
      <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-2/3" />
      <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-1/2" />
    </div>
  );
}

// ④ 父组件：创建 Promise 并用 Suspense 包裹
function UserPage({ userId }: { userId: string }): React.ReactElement {
  // Promise 在每次渲染时创建
  // React 会缓存已 resolved 的 Promise，不会重复请求
  const userPromise = fetchUserProfile(userId);

  return (
    <div className="max-w-lg mx-auto p-4">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        用户详情
      </h1>
      <Suspense fallback={<UserLoading />}>
        <UserProfile userPromise={userPromise} />
      </Suspense>
    </div>
  );
}

export default UserPage;