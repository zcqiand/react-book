// src/components/UserCardBug.tsx
import { useEffect, useState } from 'react';

function UserCardBug() {
  const [user, setUser] = useState({ name: '张三', age: 28 });

  useEffect(() => {
    console.log('用户信息更新：', user.name);
  }, [user]); // ❶ user 对象作为依赖

  function handleBirthday() {
    // 创建一个新对象，年龄加1
    const updatedUser = { ...user, age: user.age + 1 };
    setUser(updatedUser);
  }

  return (
    <div>
      <p>{user.name}，{user.age}岁</p>
      <button onClick={handleBirthday}>过生日</button>
    </div>
  );
}

export default UserCardBug;