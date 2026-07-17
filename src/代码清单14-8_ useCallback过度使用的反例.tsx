function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  //  过度使用：handleSubmit 不传递给 memo 包装的子组件
  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', { email, password });
  }, [email, password]);

  //  过度使用：handleEmailChange 只是简单的状态更新
  const handleEmailChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  }, []);

  //  过度使用：handlePasswordChange 只是简单的状态更新
  const handlePasswordChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
  }, []);

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="email"
        value={email}
        onChange={handleEmailChange}
        placeholder="邮箱"
        className="border rounded px-3 py-2 w-full"
      />
      <input
        type="password"
        value={password}
        onChange={handlePasswordChange}
        placeholder="密码"
        className="border rounded px-3 py-2 w-full"
      />
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded w-full">
        登录
      </button>
    </form>
  );
}