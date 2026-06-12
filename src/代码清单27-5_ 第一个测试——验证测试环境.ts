// src/__tests__/hello.test.ts
import { describe, it, expect } from "vitest";

function add(a: number, b: number): number {
  return a + b;
}

describe("add 函数", () => {
  it("应该正确计算两数之和", () => {
    expect(add(1, 2)).toBe(3);
  });

  it("应该处理负数", () => {
    expect(add(-1, 1)).toBe(0);
  });
});