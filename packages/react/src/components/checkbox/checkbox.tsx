import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  type ChangeEvent,
  type ComponentPropsWithoutRef,
} from "react";

export type CheckboxProps = Omit<ComponentPropsWithoutRef<"input">, "type"> & {
  /** Called with the new checked state. Use with `checked` for controlled mode. */
  onCheckedChange?: (checked: boolean) => void;
  /** Shows the mixed state. Purely visual and announced; it does not change `checked`. */
  indeterminate?: boolean;
};

/**
 * A native `<input type="checkbox">`.
 *
 * Because it is the real element, keyboard behavior (Space toggles), form
 * submission and label association all work without extra code. Style it with
 * `appearance: none` plus `:checked` and `:indeterminate`.
 *
 * Controlled: pass `checked` and `onCheckedChange`.
 * Uncontrolled: pass `defaultChecked` (or nothing).
 */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox({ onCheckedChange, onChange, indeterminate = false, ...props }, ref) {
    const innerRef = useRef<HTMLInputElement>(null);
    useImperativeHandle(ref, () => innerRef.current as HTMLInputElement);

    // `indeterminate` is a DOM property with no HTML attribute, so set it directly.
    useEffect(() => {
      if (innerRef.current) innerRef.current.indeterminate = indeterminate;
    }, [indeterminate, props.checked]);

    function handleChange(event: ChangeEvent<HTMLInputElement>) {
      onChange?.(event);
      onCheckedChange?.(event.target.checked);
    }

    return <input {...props} ref={innerRef} type="checkbox" onChange={handleChange} />;
  },
);
