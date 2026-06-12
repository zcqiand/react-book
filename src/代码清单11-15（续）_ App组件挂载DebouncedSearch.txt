// src/App.tsx
import DebouncedSearch from './components/DebouncedSearch';

function App() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>搜索示例</h1>
      <DebouncedSearch />
    </div>
  );
}

export default App;