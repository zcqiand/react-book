// 反例：不要这样做
function BadForm() {
  const [name, setName] = useState('');

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    // ❶ 没有调用 e.preventDefault()！
    console.log('提交的数据：', name);
    // 假设这里做了一些验证或 API 调用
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