// 正确的写法
function GoodForm() {
  const [name, setName] = useState('');

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();   // ❶ 阻止表单默认提交行为
    console.log('提交的数据：', name);
    // 在这里做验证或 API 调用
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button type="submit">提交</button>
    </form>
  );
}