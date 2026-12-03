import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import * as axe from "axe-core";
// jsdom does no layout or painting, so contrast cannot be checked here.
const a11y = (container: HTMLElement) =>
  axe.run(container, { rules: { "color-contrast": { enabled: false } } });
import { Switch } from "./switch.js";

describe("Switch", () => {
  it("has the switch role and its label as name", () => {
    render(<label><Switch /> Airplane mode</label>);
    expect(screen.getByRole("switch", { name: "Airplane mode" })).not.toBeChecked();
  });

  it("toggles on click and Space, reporting each state", async () => {
    const onCheckedChange = vi.fn();
    render(<Switch aria-label="x" onCheckedChange={onCheckedChange} />);
    await userEvent.click(screen.getByRole("switch"));
    await userEvent.keyboard(" ");
    expect(onCheckedChange.mock.calls).toEqual([[true], [false]]);
  });

  it("supports controlled and default state", async () => {
    const { rerender } = render(<Switch aria-label="x" checked onCheckedChange={() => {}} />);
    expect(screen.getByRole("switch")).toBeChecked();
    rerender(<Switch aria-label="x" defaultChecked />);
    expect(screen.getByRole("switch")).toBeChecked();
  });

  it("does nothing when disabled", async () => {
    const onCheckedChange = vi.fn();
    render(<Switch aria-label="x" disabled onCheckedChange={onCheckedChange} />);
    await userEvent.click(screen.getByRole("switch"));
    expect(onCheckedChange).not.toHaveBeenCalled();
  });

  it("forwards its ref and adds no class or style", () => {
    const ref = createRef<HTMLInputElement>();
    render(<Switch aria-label="x" ref={ref} />);
    expect(ref.current).not.toHaveAttribute("class");
    expect(ref.current).not.toHaveAttribute("style");
  });

  it("has no automated accessibility violations", async () => {
    const { container } = render(<label><Switch /> Airplane mode</label>);
    expect((await a11y(container)).violations).toEqual([]);
  });
});
