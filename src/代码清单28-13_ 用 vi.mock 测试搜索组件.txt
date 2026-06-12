// src/components/__tests__/ProductSearch.test.tsx
import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ProductSearch } from "../ProductSearch";

// vi.mock 会自动提升到文件顶部执行，拦截整个模块
vi.mock("../../api/products", () => ({
  searchProducts: vi.fn(),
}));

// mock 后需要重新 import 才能拿到 mock 函数的引用
import { searchProducts } from "../../api/products";

const mockSearchProducts = vi.mocked(searchProducts);

describe("ProductSearch", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("输入关键词后应显示搜索结果", async () => {
    const user = userEvent.setup();

    mockSearchProducts.mockResolvedValue([
      { id: 1, name: "React 实战", price: 89 },
    ]);

    render(<ProductSearch />);

    await user.type(screen.getByPlaceholderText("搜索商品..."), "React");

    await waitFor(() => {
      expect(screen.getByText("React 实战 - ¥89")).toBeInTheDocument();
    });

    expect(mockSearchProducts).toHaveBeenCalledWith("React");
  });

  it("无结果时应显示提示", async () => {
    const user = userEvent.setup();

    mockSearchProducts.mockResolvedValue([]);

    render(<ProductSearch />);

    await user.type(screen.getByPlaceholderText("搜索商品..."), "xyz");

    await waitFor(() => {
      expect(screen.getByText("无搜索结果")).toBeInTheDocument();
    });
  });
});