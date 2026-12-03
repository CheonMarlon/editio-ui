import { forwardRef, type ChangeEvent, type ComponentPropsWithoutRef } from "react";

export type TextareaProps = ComponentPropsWithoutRef<"textarea"> & {
  /** Called with the new text. Use with `value` for controlled mode. */
  onValueChange?: (value: string) => void;
};

/**
 * A native `<textarea>`.
 *
 * Controlled: pass `value` and `onValueChange`.
 * Uncontrolled: pass `defaultValue` (or nothing).
 */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea({ onValueChange, onChange, ...props }, ref) {
    function handleChange(event: ChangeEvent<HTMLTextAreaElement>) {
      onChange?.(event);
      onValueChange?.(event.target.value);
    }
    return <textarea {...props} ref={ref} onChange={handleChange} />;
  },
);
