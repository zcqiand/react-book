// ❶ onClick：鼠标点击事件
function DeleteButton({ onDelete }: { onDelete: (id: string) => void }) {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    // e.currentTarget 类型是 HTMLButtonElement
    e.currentTarget.disabled = true; // 点击后禁用按钮，防止重复提交
    onDelete('item-123');
  };

  return <button onClick={handleClick}>删除</button>;
}

// ❷ onChange：输入框变化事件
function SearchInput({ onSearch }: { onSearch: (query: string) => void }) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // e.currentTarget 类型是 HTMLInputElement
    onSearch(e.currentTarget.value); // .value 是 HTMLInputElement 特有属性
  };

  return <input type="text" onChange={handleChange} placeholder="搜索..." />;
}

// ❸ onSubmit：表单提交事件
function LoginForm() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // 阻止表单默认提交行为
    const formData = new FormData(e.currentTarget); // e.currentTarget 是 HTMLFormElement
    console.log('用户名:', formData.get('username'));
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="username" type="text" />
      <input name="password" type="password" />
      <button type="submit">登录</button>
    </form>
  );
}

// ❹ onKeyDown：键盘事件
function TagInput({ onAddTag }: { onAddTag: (tag: string) => void }) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const value = e.currentTarget.value.trim();
      if (value) {
        onAddTag(value);
        e.currentTarget.value = '';
      }
    }
  };

  return <input type="text" onKeyDown={handleKeyDown} placeholder="输入标签后按回车" />;
}

export { DeleteButton, SearchInput, LoginForm, TagInput };