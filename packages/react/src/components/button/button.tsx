import { forwardRef, type ComponentPropsWithoutRef } from "react";

/**
 * Props for {@link Button}: every native `<button>` attribute and event
 * handler (`disabled`, `onClick`, `aria-*`, `data-*`, `className`, `style`...).
 * Editio adds no props of its own, so the type is the native one.
 */
export type ButtonProps = ComponentPropsWithoutRef<"button">;

/**
 * A native `<button>` with no imposed styling.
 *
 * Keyboard behavior (Enter and Space activate it, Tab focuses it) and
 * disabled behavior come from the browser, not from Editio code.
 *
 * `type` defaults to `"button"` so a Button inside a `<form>` does not submit
 * it by accident. Pass `type="submit"` to opt in.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button({ type = "button", ...props }, ref) {
    return <button ref={ref} type={type} {...props} />;
  },
);
