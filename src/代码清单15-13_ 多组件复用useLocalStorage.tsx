// src/components/ThemeSwitcher.tsx
import useLocalStorage from '../hooks/useLocalStorage';

function ThemeSwitcher() {
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('theme', 'light');

  return (
    <select value={theme} onChange={(e) => setTheme(e.target.value as 'light' | 'dark')}>
      <option value="light">浅色</option>
      <option value="dark">深色</option>
    </select>
  );
}

// src/components/LanguageSelector.tsx
import useLocalStorage from '../hooks/useLocalStorage';

function LanguageSelector() {
  const [lang, setLang] = useLocalStorage<'zh' | 'en'>('language', 'zh');

  return (
    <select value={lang} onChange={(e) => setLang(e.target.value as 'zh' | 'en')}>
      <option value="zh">中文</option>
      <option value="en">English</option>
    </select>
  );
}