// src/components/UserEditor.tsx
import { useState } from 'react';

interface UserFormState {
  name: string;
  age: number;
  email: string;
  bio: string;
}

function UserEditor() {
  // 多个相关字段合并成一个对象状态
  const [form, setForm] = useState<UserFormState>({
    name: '',
    age: 0,
    email: '',
    bio: '',
  });

  // 更新单个字段需要用函数式更新 + 展开运算符
  function updateField<K extends keyof UserFormState>(
    field: K,
    value: UserFormState[K]
  ) {
    setForm(prev => ({
      ...prev,
      [field]: value,
    }));
  }

  return (
    <div>
      <input
        value={form.name}
        onChange={(e) => updateField('name', e.target.value)}
        placeholder="姓名"
      />
      <input
        type="number"
        value={form.age || ''}
        onChange={(e) => updateField('age', Number(e.target.value))}
        placeholder="年龄"
      />
      <input
        value={form.email}
        onChange={(e) => updateField('email', e.target.value)}
        placeholder="邮箱"
      />
      <textarea
        value={form.bio}
        onChange={(e) => updateField('bio', e.target.value)}
        placeholder="个人简介"
      />
    </div>
  );
}

export default UserEditor;