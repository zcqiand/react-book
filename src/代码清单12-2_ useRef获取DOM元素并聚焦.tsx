// src/components/FocusInput.tsx
import { useRef } from 'react';

function FocusInput() {
  // ❶ 创建 ref，泛型指定为 HTMLInputElement，初始值为 null
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFocus() {
    // ❷ 通过 ref.current 访问 DOM 元素，调用 focus 方法
    inputRef.current?.focus();
  }

  return (
    <div>
      <input ref={inputRef} type="text" placeholder="输入框会自动聚焦" />
      <button onClick={handleFocus}>手动聚焦</button>
    </div>
  );
}

export default FocusInput;