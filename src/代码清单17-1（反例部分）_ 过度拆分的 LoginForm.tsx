// 反例：一个 50 行的登录表单被拆成了 5 个文件

// components/LoginForm/UsernameInput.tsx
function UsernameInput({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return <input type="text" value={value} onChange={(e) => onChange(e.currentTarget.value)} />;
}

// components/LoginForm/PasswordInput.tsx
function PasswordInput({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return <input type="password" value={value} onChange={(e) => onChange(e.currentTarget.value)} />;
}

// components/LoginForm/SubmitButton.tsx
function SubmitButton({ loading }: { loading: boolean }) {
  return <button type="submit" disabled={loading}>{loading ? '登录中...' : '登录'}</button>;
}

// components/LoginForm/ErrorMessage.tsx
function ErrorMessage({ message }: { message: string }) {
  return message ? <p className="error">{message}</p> : null;
}

// components/LoginForm/index.tsx
function LoginForm() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // ... 提交逻辑
  return (
    <form onSubmit={handleSubmit}>
      <UsernameInput value={username} onChange={setUsername} />
      <PasswordInput value={password} onChange={setPassword} />
      <SubmitButton loading={loading} />
      <ErrorMessage message={error} />
    </form>
  );
}