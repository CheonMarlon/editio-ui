import { createRef, useState } from "react";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import * as axe from "axe-core";
// jsdom does no layout or painting, so contrast cannot be checked here.
const a11y = (container: HTMLElement) =>
  axe.run(container, { rules: { "color-contrast": { enabled: false } } });
import { Checkbox } from "./checkbox.js";

describe("Checkbox", () => {
  it("renders a native checkbox named by its label", () => {
    render(<label><Checkbox /> Accept</label>);
    expect(screen.getByRole("checkbox", { name: "Accept" })).not.toBeChecked();
  });

  it("toggles when uncontrolled and reports the new state", async () => {
    const onCheckedChange = vi.fn();
    render(<Checkbox aria-label="x" onCheckedChange={onCheckedChange} />);
    const box = screen.getByRole("checkbox");
    await userEvent.click(box);
    expect(box).toBeChecked();
    await userEvent.click(box);
    expect(onCheckedChange.mock.calls).toEqual([[true], [false]]);
  });

  it("respects defaultChecked", () => {
    render(<Checkbox aria-label="x" defaultChecked />);
    expect(screen.getByRole("checkbox")).toBeChecked();
  });

  it("stays put when controlled until the parent updates", async () => {
    const onCheckedChange = vi.fn();
    render(<Checkbox aria-label="x" checked={false} onCheckedChange={onCheckedChange} />);
    const box = screen.getByRole("checkbox");
    await userEvent.click(box);
    expect(onCheckedChange).toHaveBeenCalledWith(true);
    expect(box).not.toBeChecked();
  });

  it("follows the parent when controlled with state", async () => {
    function Harness() {
      const [on, setOn] = useState(false);
      return <Checkbox aria-label="x" checked={on} onCheckedChange={setOn} />;
    }
    render(<Harness />);
    await userEvent.click(screen.getByRole("checkbox"));
    expect(screen.getByRole("checkbox")).toBeChecked();
  });

  it("toggles with the Space key", async () => {
    render(<Checkbox aria-label="x" />);
    await userEvent.tab();
    await userEvent.keyboard(" ");
    expect(screen.getByRole("checkbox")).toBeChecked();
  });

  it("does nothing when disabled", async () => {
    const onCheckedChange = vi.fn();
    render(<Checkbox aria-label="x" disabled onCheckedChange={onCheckedChange} />);
    await userEvent.click(screen.getByRole("checkbox"));
    expect(onCheckedChange).not.toHaveBeenCalled();
  });

  it("exposes the indeterminate state", () => {
    const { rerender } = render(<Checkbox aria-label="x" checked={false} indeterminate onCheckedChange={() => {}} />);
    expect(screen.getByRole("checkbox")).toBePartiallyChecked();
    rerender(<Checkbox aria-label="x" checked={false} onCheckedChange={() => {}} />);
    expect(screen.getByRole("checkbox")).not.toBePartiallyChecked();
  });

  it("still calls a consumer onChange", async () => {
    const onChange = vi.fn();
    render(<Checkbox aria-label="x" onChange={onChange} />);
    await userEvent.click(screen.getByRole("checkbox"));
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it("forwards its ref and adds no class or style", () => {
    const ref = createRef<HTMLInputElement>();
    render(<Checkbox aria-label="x" ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLInputElement);
    expect(ref.current).not.toHaveAttribute("class");
    expect(ref.current).not.toHaveAttribute("style");
  });

  it("has no automated accessibility violations", async () => {
    const { container } = render(<label><Checkbox /> Accept</label>);
    expect((await a11y(container)).violations).toEqual([]);
  });
});
