import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import * as axe from "axe-core";
import { Button } from "./button.js";

describe("Button", () => {
  it("renders a native button with its accessible name", () => {
    render(<Button>Save</Button>);
    const button = screen.getByRole("button", { name: "Save" });
    expect(button.tagName).toBe("BUTTON");
  });

  it('defaults to type="button" and allows overriding it', () => {
    const { rerender } = render(<Button>Go</Button>);
    expect(screen.getByRole("button")).toHaveAttribute("type", "button");
    rerender(<Button type="submit">Go</Button>);
    expect(screen.getByRole("button")).toHaveAttribute("type", "submit");
  });

  it("does not submit a surrounding form by default", async () => {
    const onSubmit = vi.fn((e: { preventDefault: () => void }) => e.preventDefault());
    render(
      <form onSubmit={onSubmit}>
        <Button>Plain</Button>
      </form>,
    );
    await userEvent.click(screen.getByRole("button"));
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("submits a form when type is submit", async () => {
    const onSubmit = vi.fn((e: { preventDefault: () => void }) => e.preventDefault());
    render(
      <form onSubmit={onSubmit}>
        <Button type="submit">Send</Button>
      </form>,
    );
    await userEvent.click(screen.getByRole("button"));
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it("calls onClick when clicked", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Click</Button>);
    await userEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("is activated by Enter and Space when focused", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Key</Button>);
    await userEvent.tab();
    expect(screen.getByRole("button")).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await userEvent.keyboard(" ");
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it("does not fire onClick and is skipped by Tab when disabled", async () => {
    const onClick = vi.fn();
    render(<Button disabled onClick={onClick}>Off</Button>);
    const button = screen.getByRole("button");
    expect(button).toBeDisabled();
    await userEvent.click(button);
    await userEvent.tab();
    expect(onClick).not.toHaveBeenCalled();
    expect(button).not.toHaveFocus();
  });

  it("passes className, style, aria-* and data-* through", () => {
    render(
      <Button
        className="mine"
        style={{ color: "red" }}
        aria-label="Close"
        data-testid="btn"
      >
        x
      </Button>,
    );
    const button = screen.getByTestId("btn");
    expect(button).toHaveClass("mine");
    expect(button).toHaveStyle({ color: "rgb(255, 0, 0)" });
    expect(button).toHaveAccessibleName("Close");
  });

  it("adds no class or inline style of its own", () => {
    render(<Button>Bare</Button>);
    const button = screen.getByRole("button");
    expect(button).not.toHaveAttribute("class");
    expect(button).not.toHaveAttribute("style");
  });

  it("forwards its ref to the DOM button", () => {
    const ref = createRef<HTMLButtonElement>();
    render(<Button ref={ref}>Ref</Button>);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });

  it("has no automated accessibility violations", async () => {
    const { container } = render(<Button>Accessible</Button>);
    // jsdom does no layout or painting, so contrast can't be checked here.
    const results = await axe.run(container, {
      rules: { "color-contrast": { enabled: false } },
    });
    expect(results.violations).toEqual([]);
  });
});
