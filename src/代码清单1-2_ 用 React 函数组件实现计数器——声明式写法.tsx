import { useState } from 'react';

function Counter(): JSX.Element {
  const [count, setCount] = useState<number>(0);

  return (
    <div style={{ textAlign: 'center', marginTop: '20vh' }}>
      <div style={{ fontSize: '3rem', margin: '1rem 0' }}>{count}</div>
      <div>
        <button
          style={{ fontSize: '1.2rem', padding: '0.5rem 1.5rem', margin: '0 0.5rem' }}
          onClick={() => setCount(count - 1)}
        >
          -1
        </button>
        <button
          style={{ fontSize: '1.2rem', padding: '0.5rem 1.5rem', margin: '0 0.5rem' }}
          onClick={() => setCount(count + 1)}
        >
          +1
        </button>
      </div>
    </div>
  );
}

export default Counter;