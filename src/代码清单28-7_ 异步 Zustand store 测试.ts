// src/stores/__tests__/useProductStore.test.ts
import { describe, it, expect, beforeEach } from "vitest";
import { useProductStore } from "../useProductStore";

describe("useProductStore", () => {
  beforeEach(() => {
    useProductStore.setState({
      products: [],
      loading: false,
      error: null,
    });
  });

  it("fetchProducts 成功时应该更新产品列表", async () => {
    const fakeProducts = [
      { id: 1, name: "React 实战", price: 89 },
      { id: 2, name: "TypeScript 进阶", price: 69 },
    ];

    const apiCall = () => Promise.resolve(fakeProducts);

    await useProductStore.getState().fetchProducts(apiCall);

    const state = useProductStore.getState();
    expect(state.products).toEqual(fakeProducts);
    expect(state.loading).toBe(false);
    expect(state.error).toBeNull();
  });

  it("fetchProducts 失败时应该设置错误信息", async () => {
    const apiCall = () => Promise.reject(new Error("服务器错误"));

    await useProductStore.getState().fetchProducts(apiCall);

    const state = useProductStore.getState();
    expect(state.products).toEqual([]);
    expect(state.loading).toBe(false);
    expect(state.error).toBe("服务器错误");
  });

  it("fetchProducts 执行期间 loading 应为 true", async () => {
    let resolvePromise!: (value: unknown) => void;
    const apiCall = () =>
      new Promise((resolve) => {
        resolvePromise = resolve;
      });

    const fetchPromise = useProductStore
      .getState()
      .fetchProducts(apiCall as () => Promise<never>);

    // 请求还没 resolve 时，loading 应该是 true
    expect(useProductStore.getState().loading).toBe(true);

    resolvePromise([]);
    await fetchPromise;

    expect(useProductStore.getState().loading).toBe(false);
  });

  it("addProduct 应该追加产品到现有列表", async () => {
    const initialProducts = [{ id: 1, name: "React 实战", price: 89 }];
    useProductStore.setState({ products: initialProducts });

    useProductStore.getState().addProduct({
      id: 2,
      name: "TypeScript 进阶",
      price: 69,
    });

    expect(useProductStore.getState().products).toHaveLength(2);
    expect(useProductStore.getState().products[1].name).toBe(
      "TypeScript 进阶"
    );
  });
});