function Dashboard({ showUser }) {
  // ❶ 错误：在条件语句中调用 Hook
  if (showUser) {
    const [user, setUser] = useState(null);
  }

  const [theme, setTheme] = useState('light');

  return <div>{/* ... */}</div>;
}