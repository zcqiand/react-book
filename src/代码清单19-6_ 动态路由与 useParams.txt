// src/pages/UserDetail.tsx
// 动态路由：/users/:id 中的 :id 是路径参数
// useParams 读取路径参数的值

import { useParams } from 'react-router';

// 模拟用户数据
const users = [
  { id: '1', name: '张三', email: 'zhangsan@example.com' },
  { id: '2', name: '李四', email: 'lisi@example.com' },
  { id: '3', name: '王五', email: 'wangwu@example.com' },
];

function UserDetail() {
  // useParams 返回一个对象，键名与路由定义中的 :xxx 对应
  // 类型注解告诉 TypeScript id 是 string 类型
  const { id } = useParams<{ id: string }>();

  // useParams 的返回值中的字段类型是 string | undefined
  // 必须处理 undefined 的情况：直接访问路由时 URL 中可能没有参数
  if (id === undefined) {
    return <p>缺少用户 ID</p>;
  }

  const user = users.find((u) => u.id === id);

  if (!user) {
    return <p>未找到 ID 为 {id} 的用户</p>;
  }

  return (
    <main>
      <h1>{user.name}</h1>
      <p>邮箱：{user.email}</p>
      <p>ID：{user.id}</p>
    </main>
  );
}

export default UserDetail;