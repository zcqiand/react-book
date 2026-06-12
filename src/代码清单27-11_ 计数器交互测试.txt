// src/components/__tests__/Counter.test.tsx
import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Counter } from "../Counter";

describe("Counter", () => {
  it("应该渲染初始计数", () => {
    render(<Counter initialCount={5} />);

    expect(screen.getByText("当前计数：5")).toBeInTheDocument();
  });

  it("点击增加按钮后计数应该加1", () => {
    render(<Counter initialCount={0} />);

    fireEvent.click(screen.getByRole("button", { name: "增加" }));

    expect(screen.getByText("当前计数：1")).toBeInTheDocument();
  });

  it("点击减少按钮后计数应该减1", () => {
    render(<Counter initialCount={3} />);

    fireEvent.click(screen.getByRole("button", { name: "减少" }));

    expect(screen.getByText("当前计数：2")).toBeInTheDocument();
  });

  it("点击重置按钮后计数应该回到初始值", () => {
    render(<Counter initialCount={10} />);

    fireEvent.click(screen.getByRole("button", { name: "增加" }));
    fireEvent.click(screen.getByRole("button", { name: "增加" }));
    fireEvent.click(screen.getByRole("button", { name: "重置" }));

    expect(screen.getByText("当前计数：10")).toBeInTheDocument();
  });
});