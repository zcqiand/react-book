// src/hooks/useDebounce.ts
import { useState, useEffect } from 'react';

function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    // ❶ 每次 value 变化时，设置一个定时器
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // ❷ 如果在 delay 时间内 value 又变了，清除上一个定时器
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

export default useDebounce;