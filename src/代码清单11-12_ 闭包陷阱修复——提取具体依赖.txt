// src/components/UserCardFix.tsx
import { useEffect, useState } from 'react';

function UserCardFix() {
  const [name, setName] = useState('张三');
  const [age, setAge] = useState(28);

  useEffect(() => {
    console.log('用户信息更新：', name);
  }, [name]); // ❶ 只依赖具体值，而非整个对象

  function handleBirthday() {
    setAge(a => a + 1); // ❷ 只更新 age，name 不变
  }

  return (
    <div>
      <p>{name}，{age}岁</p>
      <button onClick={handleBirthday}>过生日</button>
    </div>
  );
}

export default UserCardFix;