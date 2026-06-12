// src/hooks/__tests__/useToggle.test.ts
import { describe, it, expect } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useToggle } from "../useToggle";

describe("useToggle", () => {
  it("初始值应该为 false", () => {
    const { result } = renderHook(() => useToggle());

    expect(result.current[0]).toBe(false);
  });

  it("调用 toggle 后应该切换值", () => {
    const { result } = renderHook(() => useToggle());

    act(() => {
      result.current[1](); // 调用 toggle 函数
    });

    expect(result.current[0]).toBe(true);

    act(() => {
      result.current[1](); // 再次切换
    });

    expect(result.current[0]).toBe(false);
  });

  it("应该接受自定义初始值", () => {
    const { result } = renderHook(() => useToggle(true));

    expect(result.current[0]).toBe(true);
  });
});