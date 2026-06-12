// src/hooks/__tests__/useCounter.rerender.test.ts
import { describe, it, expect } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useCounter } from "../useCounter";

describe("useCounter 参数变化", () => {
  it("rerender 时传入新初始值不影响当前计数", () => {
    const { result, rerender } = renderHook(
      ({ initialValue }: { initialValue: number }) => useCounter(initialValue),
      { initialProps: { initialValue: 0 } }
    );

    act(() => {
      result.current.increment();
    });
    expect(result.current.count).toBe(1);

    // rerender 传入新 props，但 Hook 不会重新执行 useState 的初始化
    rerender({ initialValue: 100 });
    expect(result.current.count).toBe(1);

    // reset 会使用最新的 initialValue
    act(() => {
      result.current.reset();
    });
    expect(result.current.count).toBe(100);
  });
});