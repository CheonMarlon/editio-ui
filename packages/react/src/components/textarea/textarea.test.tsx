import { createRef, useState } from "react";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import * as axe from "axe-core";
// jsdom does no layout or painting, so contrast cannot be checked here.
const a11y = (container: HTMLElement) =>
  axe.run(container, { rules: { "color-contrast": { enabled: false } } });
import { Textarea } from "./textarea.js";

describe("Textarea", () => {
  it("renders a multiline textbox named by its label", () => {
    render(<label>Notes <Textarea /></label>);
    expect(screen.getByRole("textbox", { name: "Notes" }).tagName).toBe("TEXTAREA");
  });

  it("types when uncontrolled and reports the string value", async () => {
    const onValueChange = vi.fn();
    render(<Textarea aria-label="x" onValueChange={onValueChange} />);
    await userEvent.type(screen.getByRole("textbox"), "a{Enter}b");
    expect(onValueChange).toHaveBeenLastCalledWith("a\nb");
  });

  it("respects defaultValue", () => {
    render(<Textarea aria-label="x" defaultValue="start" />);
    expect(screen.getByRole("textbox")).toHaveValue("start");
  });

  it("follows the parent when controlled with state", async () => {
    function Harness() {
      const [v, setV] = useState("");
      return <Textarea aria-label="x" value={v} onValueChange={setV} />;
    }
    render(<Harness />);
    await userEvent.type(screen.getByRole("textbox"), "ok");
    expect(screen.getByRole("textbox")).toHaveValue("ok");
  });

  it("stays put when controlled until the parent updates", async () => {
    render(<Textarea aria-label="x" value="fixed" onValueChange={() => {}} />);
    await userEvent.type(screen.getByRole("textbox"), "a");
    expect(screen.getByRole("textbox")).toHaveValue("fixed");
  });

  it("forwards its ref and adds no class or style", () => {
    const ref = createRef<HTMLTextAreaElement>();
    render(<Textarea aria-label="x" ref={ref} />);
    expect(ref.current).not.toHaveAttribute("class");
    expect(ref.current).not.toHaveAttribute("style");
  });

  it("has no automated accessibility violations", async () => {
    const { container } = render(<label>Notes <Textarea /></label>);
    expect((await a11y(container)).violations).toEqual([]);
  });
});
