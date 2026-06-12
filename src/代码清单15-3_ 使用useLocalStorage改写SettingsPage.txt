// src/pages/SettingsPage.tsx
import useLocalStorage from '../hooks/useLocalStorage';

function SettingsPage() {
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('theme', 'light');

  return (
    <div>
      <h1>设置</h1>
      <select
        value={theme}
        onChange={(e) => setTheme(e.target.value as 'light' | 'dark')}
      >
        <option value="light">浅色</option>
        <option value="dark">深色</option>
      </select>
    </div>
  );
}

export default SettingsPage;