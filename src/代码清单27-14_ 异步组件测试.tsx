// src/components/__tests__/UserList.test.tsx
import { describe, it, expect } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { UserList } from "../UserList";

describe("UserList", () => {
  it("加载中应该显示加载提示，数据到达后显示用户列表", async () => {
    const fakeUsers = [
      { id: 1, name: "张三" },
      { id: 2, name: "李四" },
    ];

    const fetchUsers = () =>
      new Promise<{ id: number; name: string }[]>((resolve) => {
        setTimeout(() => resolve(fakeUsers), 100);
      });

    render(<UserList fetchUsers={fetchUsers} />);

    // 断言加载中状态
    expect(screen.getByText("加载中...")).toBeInTheDocument();

    // 等待异步操作完成，断言最终结果
    await waitFor(() => {
      expect(screen.getByText("张三")).toBeInTheDocument();
      expect(screen.getByText("李四")).toBeInTheDocument();
    });
  });

  it("请求失败时应该显示错误信息", async () => {
    const fetchUsers = () =>
      new Promise<never>((_, reject) => {
        setTimeout(() => reject(new Error("网络错误")), 100);
      });

    render(<UserList fetchUsers={fetchUsers} />);

    await waitFor(() => {
      expect(screen.getByText("加载失败：网络错误")).toBeInTheDocument();
    });
  });
});