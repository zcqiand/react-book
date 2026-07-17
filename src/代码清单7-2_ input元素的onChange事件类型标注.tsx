// src/components/TextInput.tsx
import { useState } from 'react';

function TextInput() {
  const [text, setText] = useState('');

  // ❶ 标注参数 e 的类型为 React.ChangeEvent<HTMLInputElement>
  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    // ❷ e.target 是 HTMLInputElement，可以通过 .value 获取输入值
    setText(e.target.value);
  }

  return (
    <div>
      <input
        type="text"
        value={text}
        onChange={handleChange}
        placeholder="输入一些文字"
      />
      <p>你输入了：{text}</p>
    </div>
  );
}

export default TextInput;