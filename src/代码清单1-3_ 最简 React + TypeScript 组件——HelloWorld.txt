import { useState } from 'react';

function HelloWorld(): JSX.Element {
  const [greeting, setGreeting] = useState<string>('你好，React！');

  return (
    <div style={{ textAlign: 'center', marginTop: '20vh' }}>
      <h1>{greeting}</h1>
      <button
        onClick={() => setGreeting('你已经踏出了 React 的第一步！')}
      >
        点击我
      </button>
    </div>
  );
}

export default HelloWorld;