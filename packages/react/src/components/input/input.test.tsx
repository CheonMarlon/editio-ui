import { createRef, useState } from "react";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import * as axe from "axe-core";
// jsdom does no layout or painting, so contrast cannot be checked here.
const a11y = (container: HTMLElement) =>
  axe.run(container, { rules: { "color-contrast": { enabled: false } } });
import { Input } from "./input.js";

describe("Input", () => {
  it("renders a textbox named by its label", () => {
    render(<label>Email <Input /></label>);
    expect(screen.getByRole("textbox", { name: "Email" })).toBeInTheDocument();
  });

  it("types when uncontrolled and reports the string value", async () => {
    const onValueChange = vi.fn();
    render(<Input aria-label="x" onValueChange={onValueChange} />);
    await userEvent.type(screen.getByRole("textbox"), "hi");
    expect(onValueChange.mock.calls).toEqual([["h"], ["hi"]]);
    expect(screen.getByRole("textbox")).toHaveValue("hi");
  });

  it("respects defaultValue", () => {
    render(<Input aria-label="x" defaultValue="start" />);
    expect(screen.getByRole("textbox")).toHaveValue("start");
  });

  it("stays put when controlled until the parent updates", async () => {
    const onValueChange = vi.fn();
    render(<Input aria-label="x" value="fixed" onValueChange={onValueChange} />);
    await userEvent.type(screen.getByRole("textbox"), "a");
    expect(onValueChange).toHaveBeenCalledWith("fixeda");
    expect(screen.getByRole("textbox")).toHaveValue("fixed");
  });

  it("follows the parent when controlled with state", async () => {
    function Harness() {
      const [v, setV] = useState("");
      return <Input aria-label="x" value={v} onValueChange={setV} />;
    }
    render(<Harness />);
    await userEvent.type(screen.getByRole("textbox"), "ok");
    expect(screen.getByRole("textbox")).toHaveValue("ok");
  });

  it("does not change when readOnly or disabled", async () => {
    const { rerender } = render(<Input aria-label="x" readOnly defaultValue="a" />);
    await userEvent.type(screen.getByRole("textbox"), "b");
    expect(screen.getByRole("textbox")).toHaveValue("a");
    rerender(<Input aria-label="x" disabled defaultValue="a" />);
    expect(screen.getByRole("textbox")).toBeDisabled();
  });

  it("passes type through", () => {
    render(<Input aria-label="x" type="email" />);
    expect(screen.getByRole("textbox")).toHaveAttribute("type", "email");
  });

  it("forwards its ref and adds no class or style", () => {
    const ref = createRef<HTMLInputElement>();
    render(<Input aria-label="x" ref={ref} />);
    expect(ref.current).not.toHaveAttribute("class");
    expect(ref.current).not.toHaveAttribute("style");
  });

  it("has no automated accessibility violations", async () => {
    const { container } = render(<label>Email <Input /></label>);
    expect((await a11y(container)).violations).toEqual([]);
  });
});
