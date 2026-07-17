// src/components/UncontrolledForm.tsx
import { useRef } from 'react';

function UncontrolledForm() {
  const usernameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // ❶ 提交时统一读取 ref 的值
    const formData = {
      username: usernameRef.current?.value || '',
      email: emailRef.current?.value || '',
      password: passwordRef.current?.value || '',
    };

    console.log('提交的数据：', formData);
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>用户名</label>
        <input type="text" ref={usernameRef} />
      </div>
      <div>
        <label>邮箱</label>
        <input type="email" ref={emailRef} />
      </div>
      <div>
        <label>密码</label>
        <input type="password" ref={passwordRef} />
      </div>
      <button type="submit">提交</button>
    </form>
  );
}

export default UncontrolledForm;