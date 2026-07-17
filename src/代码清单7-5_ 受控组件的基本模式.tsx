// src/components/ControlledInput.tsx
import { useState } from 'react';

function ControlledInput() {
  // ❶ State 是表单值的唯一真相源
  const [value, setValue] = useState<string>('');

  // ❷ 每次输入都更新 State
  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setValue(e.target.value);
  }

  return (
    <input
      type="text"
      // ❸ value 来自 State，onChange 更新 State
      value={value}
      onChange={handleChange}
    />
  );
}

export default ControlledInput;