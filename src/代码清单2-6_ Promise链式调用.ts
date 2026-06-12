// 模拟异步请求：根据 ID 获取用户信息
function fetchUser(id: number): Promise<{ id: number; name: string; role: string }> {
  return new Promise((resolve, reject): void => {
    setTimeout((): void => {
      if (id > 0) {
        resolve({ id, name: 'Alice', role: 'admin' });
      } else {
        reject(new Error('用户 ID 必须大于 0'));
      }
    }, 500);
  });
}

// Promise 链式调用
fetchUser(1)
  .then((user: { id: number; name: string; role: string }): void => {
    console.log('获取到用户：', user.name);
    console.log('角色：', user.role);
  })
  .catch((error: Error): void => {
    console.error('请求失败：', error.message);
  })
  .finally((): void => {
    console.log('请求完成（无论成功或失败）');
  });