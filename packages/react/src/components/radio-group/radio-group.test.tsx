import { createRef, useState } from "react";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import * as axe from "axe-core";
// jsdom does no layout or painting, so contrast cannot be checked here.
const a11y = (container: HTMLElement) =>
  axe.run(container, { rules: { "color-contrast": { enabled: false } } });
import { RadioGroup } from "./radio-group.js";

function Plans(props: Partial<React.ComponentProps<typeof RadioGroup.Root>>) {
  return (
    <RadioGroup.Root aria-label="Plan" {...props}>
      <label><RadioGroup.Item value="a" /> Alpha</label>
      <label><RadioGroup.Item value="b" /> Beta</label>
      <label><RadioGroup.Item value="c" /> Gamma</label>
    </RadioGroup.Root>
  );
}

describe("RadioGroup", () => {
  it("renders a named radiogroup with labelled radios", () => {
    render(<Plans />);
    expect(screen.getByRole("radiogroup", { name: "Plan" })).toBeInTheDocument();
    expect(screen.getAllByRole("radio")).toHaveLength(3);
    expect(screen.getByRole("radio", { name: "Beta" })).not.toBeChecked();
  });

  it("selects on click and reports the value when uncontrolled", async () => {
    const onValueChange = vi.fn();
    render(<Plans onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("radio", { name: "Beta" }));
    expect(screen.getByRole("radio", { name: "Beta" })).toBeChecked();
    expect(onValueChange).toHaveBeenCalledWith("b");
  });

  it("respects defaultValue", () => {
    render(<Plans defaultValue="c" />);
    expect(screen.getByRole("radio", { name: "Gamma" })).toBeChecked();
  });

  it("stays put when controlled until the parent updates", async () => {
    const onValueChange = vi.fn();
    render(<Plans value="a" onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("radio", { name: "Beta" }));
    expect(onValueChange).toHaveBeenCalledWith("b");
    expect(screen.getByRole("radio", { name: "Alpha" })).toBeChecked();
  });

  it("follows the parent when controlled with state", async () => {
    function Harness() {
      const [v, setV] = useState("a");
      return <Plans value={v} onValueChange={setV} />;
    }
    render(<Harness />);
    await userEvent.click(screen.getByRole("radio", { name: "Gamma" }));
    expect(screen.getByRole("radio", { name: "Gamma" })).toBeChecked();
  });

  it("moves selection with the arrow keys", async () => {
    render(<Plans defaultValue="a" />);
    await userEvent.tab();
    expect(screen.getByRole("radio", { name: "Alpha" })).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    expect(screen.getByRole("radio", { name: "Beta" })).toBeChecked();
    await userEvent.keyboard("{ArrowUp}{ArrowUp}");
    expect(screen.getByRole("radio", { name: "Gamma" })).toBeChecked();
  });

  it("shares one name across items so the browser groups them", () => {
    render(<Plans />);
    const names = new Set(screen.getAllByRole("radio").map((r) => r.getAttribute("name")));
    expect(names.size).toBe(1);
    expect([...names][0]).toBeTruthy();
  });

  it("disables every item when the group is disabled", async () => {
    const onValueChange = vi.fn();
    render(<Plans disabled onValueChange={onValueChange} />);
    for (const radio of screen.getAllByRole("radio")) expect(radio).toBeDisabled();
    await userEvent.click(screen.getByRole("radio", { name: "Beta" }));
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("can disable a single item", () => {
    render(
      <RadioGroup.Root aria-label="x">
        <label><RadioGroup.Item value="a" disabled /> A</label>
        <label><RadioGroup.Item value="b" /> B</label>
      </RadioGroup.Root>,
    );
    expect(screen.getByRole("radio", { name: "A" })).toBeDisabled();
    expect(screen.getByRole("radio", { name: "B" })).toBeEnabled();
  });

  it("throws a clear error when an item is used outside a group", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<RadioGroup.Item value="a" />)).toThrow(/inside RadioGroup.Root/);
    spy.mockRestore();
  });

  it("forwards refs and adds no class or style", () => {
    const rootRef = createRef<HTMLDivElement>();
    const itemRef = createRef<HTMLInputElement>();
    render(
      <RadioGroup.Root aria-label="x" ref={rootRef}>
        <RadioGroup.Item value="a" aria-label="A" ref={itemRef} />
      </RadioGroup.Root>,
    );
    expect(rootRef.current).toBeInstanceOf(HTMLDivElement);
    expect(itemRef.current).toBeInstanceOf(HTMLInputElement);
    expect(rootRef.current).not.toHaveAttribute("class");
    expect(itemRef.current).not.toHaveAttribute("style");
  });

  it("has no automated accessibility violations", async () => {
    const { container } = render(<Plans defaultValue="a" />);
    expect((await a11y(container)).violations).toEqual([]);
  });
});
