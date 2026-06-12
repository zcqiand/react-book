// 反例：不要这样做！
function UserProfileBroken() {
  const [user, setUser] = useState<User>({
    name: '张三',
    age: 28,
    email: 'zhangsan@example.com',
  });

  function handleBrokenUpdate() {
    // ❶ 直接修改对象的属性
    user.name = '李四';   // 不要这样做！

    // ❷ 调用 setState 传入同一个对象引用
    setUser(user);        // React 检测不到变化，不触发重渲染
  }

  return (
    <div>
      <p>姓名：{user.name}</p>
      <button onClick={handleBrokenUpdate}>修改姓名（坏的方法）</button>
    </div>
  );
}