// src/components/__tests__/ProductManager.integration.test.tsx
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ProductManager } from "../ProductManager";

describe("ProductManager 集成测试", () => {
  it("初始状态应显示空列表提示", () => {
    render(<ProductManager />);

    expect(screen.getByText("暂无商品")).toBeInTheDocument();
  });

  it("添加商品后列表应实时更新", async () => {
    const user = userEvent.setup();
    render(<ProductManager />);

    await user.type(screen.getByPlaceholderText("商品名称"), "React 实战");
    await user.type(screen.getByPlaceholderText("价格"), "89");
    await user.click(screen.getByRole("button", { name: "添加商品" }));

    expect(screen.getByText("React 实战 - ¥89")).toBeInTheDocument();
    expect(screen.queryByText("暂无商品")).not.toBeInTheDocument();
  });

  it("添加多个商品后列表应显示全部", async () => {
    const user = userEvent.setup();
    render(<ProductManager />);

    // 添加第一个商品
    await user.type(screen.getByPlaceholderText("商品名称"), "React 实战");
    await user.type(screen.getByPlaceholderText("价格"), "89");
    await user.click(screen.getByRole("button", { name: "添加商品" }));

    // 添加第二个商品
    await user.type(screen.getByPlaceholderText("商品名称"), "TS 进阶");
    await user.type(screen.getByPlaceholderText("价格"), "69");
    await user.click(screen.getByRole("button", { name: "添加商品" }));

    expect(screen.getByText("React 实战 - ¥89")).toBeInTheDocument();
    expect(screen.getByText("TS 进阶 - ¥69")).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
  });

  it("提交后表单应清空", async () => {
    const user = userEvent.setup();
    render(<ProductManager />);

    const nameInput = screen.getByPlaceholderText("商品名称");
    const priceInput = screen.getByPlaceholderText("价格");

    await user.type(nameInput, "React 实战");
    await user.type(priceInput, "89");
    await user.click(screen.getByRole("button", { name: "添加商品" }));

    expect(nameInput).toHaveValue("");
    expect(priceInput).toHaveValue("");
  });
});