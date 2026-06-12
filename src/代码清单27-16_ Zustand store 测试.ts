// src/stores/__tests__/useCartStore.test.ts
import { describe, it, expect, beforeEach } from "vitest";
import { useCartStore } from "../useCartStore";

describe("useCartStore", () => {
  // 每个测试前重置 store 状态，避免测试间相互影响
  beforeEach(() => {
    useCartStore.setState({
      items: [],
      total: 0,
    });
  });

  it("初始状态应该为空购物车", () => {
    const state = useCartStore.getState();

    expect(state.items).toEqual([]);
    expect(state.total).toBe(0);
  });

  it("addItem 应该添加商品并更新总价", () => {
    const { addItem } = useCartStore.getState();

    addItem({ id: 1, name: "React 实战", price: 89 });

    const state = useCartStore.getState();
    expect(state.items).toHaveLength(1);
    expect(state.items[0].name).toBe("React 实战");
    expect(state.total).toBe(89);
  });

  it("removeItem 应该移除商品并更新总价", () => {
    const { addItem, removeItem } = useCartStore.getState();

    addItem({ id: 1, name: "React 实战", price: 89 });
    addItem({ id: 2, name: "TypeScript 进阶", price: 69 });

    removeItem(1);

    const state = useCartStore.getState();
    expect(state.items).toHaveLength(1);
    expect(state.items[0].name).toBe("TypeScript 进阶");
    expect(state.total).toBe(69);
  });
});