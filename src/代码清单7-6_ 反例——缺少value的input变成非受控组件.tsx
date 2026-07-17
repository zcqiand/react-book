// 反例：不要这样做
function BadInput() {
  const [text, setText] = useState('');

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setText(e.target.value);
    // 问题：没有设置 value 属性
  }

  return (
    <input
      type="text"
      // ❶ 缺少 value 属性！
      onChange={handleChange}
    />
  );
}