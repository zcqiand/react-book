import { useState, useTransition } from 'react';

function SearchBox() {
  const [text, setText] = useState('');
  const [results, setResults] = useState<string[]>([]);
  const [isPending, startTransition] = useTransition();

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setText(e.target.value); // 紧急：输入框立即更新
    startTransition(() => {
      // 非紧急：搜索结果可以稍后更新
      const filtered = performExpensiveSearch(e.target.value);
      setResults(filtered);
    });
  }

  return (
    <div>
      <input value={text} onChange={handleChange} />
      {isPending && <span>搜索中...</span>}
      <ul>{results.map(r => <li key={r}>{r}</li>)}</ul>
    </div>
  );
}