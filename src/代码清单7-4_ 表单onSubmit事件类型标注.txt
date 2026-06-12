// src/components/SimpleForm.tsx
import { useState } from 'react';

function SimpleForm() {
  const [name, setName] = useState('');

  // ❶ onSubmit 的事件类型是 React.FormEvent<HTMLFormElement>
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    // ❷ 阻止表单默认提交行为（页面刷新）
    e.preventDefault();
    console.log('提交的数据：', name);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button type="submit">提交</button>
    </form>
  );
}

export default SimpleForm;