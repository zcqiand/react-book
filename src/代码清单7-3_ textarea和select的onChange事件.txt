// src/components/FormExamples.tsx
import { useState } from 'react';

function FormExamples() {
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');

  // textarea 的事件类型同样是 React.ChangeEvent<HTMLTextAreaElement>
  function handleTextareaChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    setDescription(e.target.value);
  }

  // select 的事件类型是 React.ChangeEvent<HTMLSelectElement>
  function handleSelectChange(e: React.ChangeEvent<HTMLSelectElement>) {
    setCategory(e.target.value);
  }

  return (
    <div>
      <textarea
        value={description}
        onChange={handleTextareaChange}
        placeholder="输入描述"
      />
      <select value={category} onChange={handleSelectChange}>
        <option value="">请选择分类</option>
        <option value="tech">技术</option>
        <option value="life">生活</option>
      </select>
      <p>描述：{description}</p>
      <p>分类：{category}</p>
    </div>
  );
}

export default FormExamples;