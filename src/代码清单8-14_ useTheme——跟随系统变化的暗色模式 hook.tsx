// src/hooks/useTheme.ts
import { useEffect, useState } from 'react';

type Theme = 'light' | 'dark' | 'system';

function applyDark(should: boolean) {
  document.documentElement.classList.toggle('dark', should);
}

export function useTheme() {
  // 初值从 DOM 读取：内联脚本已经把正确的类挂上，避免闪烁
  const [theme, setTheme] = useState<Theme>(
    () => (localStorage.getItem('theme') as Theme) || 'system'
  );

  // ❶ 监听系统偏好变化——只在用户选 system 时生效
  useEffect(() => {
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = () => {
      if (theme === 'system') applyDark(mql.matches);
    };
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, [theme]);

  // ❷ 用户切换时落盘并立即应用
  function toggle(next: Theme) {
    setTheme(next);
    localStorage.setItem('theme', next);
    if (next === 'system') {
      applyDark(window.matchMedia('(prefers-color-scheme: dark)').matches);
    } else {
      applyDark(next === 'dark');
    }
  }

  return { theme, toggle };
}