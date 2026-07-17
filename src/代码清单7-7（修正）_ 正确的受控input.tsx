// 正确的写法
function GoodInput() {
  const [text, setText] = useState<string>('');

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setText(e.target.value);
  }

  return (
    <input
      type="text"
      value={text}           // ❶ 加上 value 属性
      onChange={handleChange}
    />
  );
}