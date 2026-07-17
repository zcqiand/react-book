// src/components/__tests__/CartFlow.integration.test.tsx
import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useCartStore } from "../../stores/useCartStore";
import { ProductCard } from "../ProductCard";
import { CartSummary } from "../CartSummary";

// ProductCard: 显示商品信息和"加入购物车"按钮
// CartSummary: 显示购物车商品数量和总价
// 这两个组件都读取 useCartStore

describe("购物车流程集成测试", () => {
  beforeEach(() => {
    useCartStore.setState({ items: [], total: 0 });
  });

  it("添加商品后购物车摘要应同步更新", async () => {
    const user = userEvent.setup();

    render(
      <div>
        <ProductCard
          product={{ id: 1, name: "React 实战", price: 89 }}
        />
        <ProductCard
          product={{ id: 2, name: "TS 进阶", price: 69 }}
        />
        <CartSummary />
      </div>
    );

    // 初始状态：购物车为空
    expect(screen.getByText("购物车：0 件商品")).toBeInTheDocument();
    expect(screen.getByText("合计：¥0")).toBeInTheDocument();

    // 添加第一件商品
    await user.click(
      screen.getByRole("button", { name: "加入购物车 React 实战" })
    );

    expect(screen.getByText("购物车：1 件商品")).toBeInTheDocument();
    expect(screen.getByText("合计：¥89")).toBeInTheDocument();

    // 添加第二件商品
    await user.click(
      screen.getByRole("button", { name: "加入购物车 TS 进阶" })
    );

    expect(screen.getByText("购物车：2 件商品")).toBeInTheDocument();
    expect(screen.getByText("合计：¥158")).toBeInTheDocument();
  });
});