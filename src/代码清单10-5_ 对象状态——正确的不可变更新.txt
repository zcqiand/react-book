// src/components/UserProfile.tsx
import { useState } from 'react';

interface User {
  name: string;
  age: number;
  email: string;
}

function UserProfile() {
  const [user, setUser] = useState<User>({
    name: '张三',
    age: 28,
    email: 'zhangsan@example.com',
  });

  // ❶ 更新单个字段：创建新对象，展开旧属性，覆写目标字段
  function handleNameChange(newName: string) {
    setUser(prev => ({
      ...prev,
      name: newName,
    }));
  }

  // ❷ 批量更新：创建新对象，展开旧属性，覆写多个字段
  function handleUpdate(name: string, age: number) {
    setUser(prev => ({
      ...prev,
      name,
      age,
    }));
  }

  return (
    <div>
      <p>姓名：{user.name}</p>
      <p>年龄：{user.age}</p>
      <p>邮箱：{user.email}</p>
      <input
        value={user.name}
        onChange={(e) => handleNameChange(e.target.value)}
        placeholder="修改姓名"
      />
    </div>
  );
}

export default UserProfile;