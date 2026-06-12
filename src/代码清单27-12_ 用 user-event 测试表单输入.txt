// src/components/__tests__/SearchForm.test.tsx
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SearchForm } from "../SearchForm";

describe("SearchForm", () => {
  it("输入关键词并提交后应该调用 onSearch", async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();

    render(<SearchForm onSearch={onSearch} />);

    const input = screen.getByPlaceholderText("输入关键词...");
    await user.type(input, "React");
    await user.click(screen.getByRole("button", { name: "搜索" }));

    expect(onSearch).toHaveBeenCalledWith("React");
  });
});