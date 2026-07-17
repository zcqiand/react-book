// src/components/__tests__/UserCard.test.tsx
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { UserCard } from "../UserCard";

describe("UserCard", () => {
  it("应该渲染用户的姓名、邮箱和角色", () => {
    render(<UserCard name="张三" email="zhang@example.com" role="管理员" />);

    expect(screen.getByText("张三")).toBeInTheDocument();
    expect(screen.getByText("zhang@example.com")).toBeInTheDocument();
    expect(screen.getByText("管理员")).toBeInTheDocument();
  });

  it("应该将姓名渲染为标题", () => {
    render(<UserCard name="张三" email="zhang@example.com" role="管理员" />);

    const heading = screen.getByRole("heading", { level: 3 });
    expect(heading).toHaveTextContent("张三");
  });
});