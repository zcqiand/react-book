// src/hooks/useUser.ts
function useUser(showUser: boolean) {
  // ❶ Hook 内部决定是否返回 user 数据
  const [user, setUser] = useState(null);
  // ... 其他逻辑

  return showUser ? user : null;
}