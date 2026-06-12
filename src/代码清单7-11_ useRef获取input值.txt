// src/components/UncontrolledInput.tsx
import { useRef } from 'react';

function UncontrolledInput() {
  // ❶ 创建 ref，类型参数是目标元素的类型
  const inputRef = useRef<HTMLInputElement>(null);

  function handleClick() {
    // ❷ 通过 ref.current 访问 DOM 元素
    const value = inputRef.current?.value;
    console.log('输入的值：', value);
  }

  return (
    <div>
      {/* ❸ 把 ref 绑定到 input 元素 */}
      <input type="text" ref={inputRef} />
      <button onClick={handleClick}>读取值</button>
    </div>
  );
}

export default UncontrolledInput;