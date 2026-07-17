// src/pages/SettingsPage.tsx
import { useState, useEffect } from 'react';

function SettingsPage() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  // ❶ 页面加载时从 localStorage 读取
  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') {
      setTheme(saved);
    }
  }, []);

  // ❷ 状态变化时同步写入 localStorage
  useEffect(() => {
    localStorage.setItem('theme', theme);
  }, [theme]);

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