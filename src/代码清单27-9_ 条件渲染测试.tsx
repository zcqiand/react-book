// src/components/__tests__/LoginStatus.test.tsx
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { LoginStatus } from "../LoginStatus";

describe("LoginStatus", () => {
  it("未登录时应该显示登录按钮", () => {
    render(<LoginStatus isLoggedIn={false} />);

    expect(screen.getByRole("button", { name: "请登录" })).toBeInTheDocument();
    expect(screen.queryByText("欢迎回来")).not.toBeInTheDocument();
  });

  it("已登录时应该显示欢迎信息", () => {
    render(<LoginStatus isLoggedIn={true} username="张三" />);

    expect(screen.getByText("欢迎回来，张三")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "请登录" })).not.toBeInTheDocument();
  });
});