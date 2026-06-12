// src/hooks/__tests__/useFetch.test.ts
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { useFetch } from "../useFetch";

describe("useFetch", () => {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    globalThis.fetch = vi.fn();
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it("初始状态应为 loading，数据到达后更新为正确数据", async () => {
    const fakeUsers = [
      { id: 1, name: "张三" },
      { id: 2, name: "李四" },
    ];

    (globalThis.fetch as ReturnType<typeof vi.fn>).mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(fakeUsers),
    });

    const { result } = renderHook(() =>
      useFetch<{ id: number; name: string }[]>("/api/users")
    );

    // 初始状态：loading
    expect(result.current.loading).toBe(true);
    expect(result.current.data).toBeNull();

    // 等待异步请求完成
    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.data).toEqual(fakeUsers);
    expect(result.current.error).toBeNull();
  });

  it("请求失败时应该设置 error", async () => {
    (globalThis.fetch as ReturnType<typeof vi.fn>).mockResolvedValue({
      ok: false,
      status: 404,
    });

    const { result } = renderHook(() => useFetch("/api/not-found"));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.error).toBe("HTTP 404");
    expect(result.current.data).toBeNull();
  });

  it("网络异常时应该捕获错误", async () => {
    (globalThis.fetch as ReturnType<typeof vi.fn>).mockRejectedValue(
      new Error("网络连接失败")
    );

    const { result } = renderHook(() => useFetch("/api/users"));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.error).toBe("网络连接失败");
  });

  it("refetch 应该重新发起请求", async () => {
    const firstData = [{ id: 1, name: "张三" }];
    const secondData = [
      { id: 1, name: "张三" },
      { id: 2, name: "李四" },
    ];

    const mockFetch = globalThis.fetch as ReturnType<typeof vi.fn>;
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(firstData),
    });
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(secondData),
    });

    const { result } = renderHook(() => useFetch("/api/users"));

    await waitFor(() => {
      expect(result.current.data).toEqual(firstData);
    });

    // 触发 refetch
    result.current.refetch();

    await waitFor(() => {
      expect(result.current.data).toEqual(secondData);
    });

    expect(mockFetch).toHaveBeenCalledTimes(2);
  });
});