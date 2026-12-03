import { forwardRef, type ChangeEvent, type ComponentPropsWithoutRef } from "react";

export type InputProps = ComponentPropsWithoutRef<"input"> & {
  /** Called with the new text. Use with `value` for controlled mode. */
  onValueChange?: (value: string) => void;
};

/**
 * A native `<input>`. Pass `type` ("email", "password", "search"...) as usual.
 *
 * Controlled: pass `value` and `onValueChange`.
 * Uncontrolled: pass `defaultValue` (or nothing).
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  function Input({ onValueChange, onChange, ...props }, ref) {
    function handleChange(event: ChangeEvent<HTMLInputElement>) {
      onChange?.(event);
      onValueChange?.(event.target.value);
    }
    return <input {...props} ref={ref} onChange={handleChange} />;
  },
);
