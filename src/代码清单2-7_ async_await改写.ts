// 复用上面定义的 fetchUser 函数

async function loadAndPrintUser(id: number): Promise<void> {
  try {
    const user: { id: number; name: string; role: string } = await fetchUser(id);
    console.log('获取到用户：', user.name);
    console.log('角色：', user.role);
  } catch (error) {
    // error 类型窄化为 unknown，需要判断
    if (error instanceof Error) {
      console.error('请求失败：', error.message);
    }
  } finally {
    console.log('请求完成（无论成功或失败）');
  }
}

loadAndPrintUser(1);

// ---- 并发请求：多个异步操作同时执行 ----
async function loadMultipleUsers(): Promise<void> {
  const ids: number[] = [1, 2, 3];

  // Promise.all：三个请求同时发出，全部完成后返回结果数组
  const users: { id: number; name: string; role: string }[] = await Promise.all(
    ids.map((id: number): Promise<{ id: number; name: string; role: string }> =>
      fetchUser(id)
    )
  );

  console.log('所有用户：', users);
}

loadMultipleUsers();