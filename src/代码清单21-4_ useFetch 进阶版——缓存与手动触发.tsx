// src/hooks/useFetch.ts

import { useState, useEffect, useCallback, useRef } from 'react';

interface FetchState<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
}

// 模块级缓存
const cache = new Map<string, { data: unknown; timestamp: number }>();
const CACHE_TTL = 5 * 60 * 1000; // 5 分钟

function useFetch<T>(
  url: string,
  options?: { enabled?: boolean }
): FetchState<T> & { refetch: () => void } {
  const enabled = options?.enabled ?? true;

  const [state, setState] = useState<FetchState<T>>({
    data: null,
    loading: true,
    error: null,
  });

  // refetch 触发器：用 useState 确保是响应式值
  const [refetchTrigger, setRefetchTrigger] = useState(0);

  const refetch = useCallback(() => {
    cache.delete(url);
    setRefetchTrigger((n) => n + 1);
  }, [url]);

  useEffect(() => {
    if (!enabled) return;

    const controller = new AbortController();

    async function fetchData() {
      // 检查缓存
      const cached = cache.get(url);
      if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
        setState({ data: cached.data as T, loading: false, error: null });
        return;
      }

      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        const json = await response.json();

        // 写入缓存
        cache.set(url, { data: json, timestamp: Date.now() });

        setState({ data: json, loading: false, error: null });
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
        setState({ data: null, loading: false, error: err as Error });
      }
    }

    fetchData();

    return () => controller.abort();
  }, [url, enabled, refetchTrigger]);

  return { ...state, refetch };
}

export default useFetch;