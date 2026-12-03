import { render, screen } from "@testing-library/react";
import * as axe from "axe-core";
// jsdom does no layout or painting, so contrast cannot be checked here.
const a11y = (container: HTMLElement) =>
  axe.run(container, { rules: { "color-contrast": { enabled: false } } });
import { Separator } from "./separator.js";

describe("Separator", () => {
  it("renders a native hr by default", () => {
    render(<Separator />);
    const sep = screen.getByRole("separator");
    expect(sep.tagName).toBe("HR");
  });

  it("marks a vertical separator with its orientation", () => {
    render(<Separator orientation="vertical" />);
    const sep = screen.getByRole("separator");
    expect(sep).toHaveAttribute("aria-orientation", "vertical");
    expect(sep.tagName).toBe("DIV");
  });

  it("hides a decorative separator from assistive tech", () => {
    render(<Separator decorative data-testid="s" />);
    expect(screen.queryByRole("separator")).toBeNull();
    expect(screen.getByTestId("s")).toHaveAttribute("role", "none");
  });

  it("passes className, style and data attributes through", () => {
    render(<Separator className="line" style={{ margin: 0 }} data-testid="s" />);
    expect(screen.getByTestId("s")).toHaveClass("line");
  });

  it("adds no class or style of its own", () => {
    render(<Separator />);
    expect(screen.getByRole("separator")).not.toHaveAttribute("class");
    expect(screen.getByRole("separator")).not.toHaveAttribute("style");
  });

  it("has no automated accessibility violations", async () => {
    const { container } = render(
      <div><p>a</p><Separator /><p>b</p><Separator orientation="vertical" /></div>,
    );
    expect((await a11y(container)).violations).toEqual([]);
  });
});
