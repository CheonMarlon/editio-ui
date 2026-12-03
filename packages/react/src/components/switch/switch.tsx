import { forwardRef } from "react";
import { Checkbox, type CheckboxProps } from "../checkbox/checkbox.js";

export type SwitchProps = Omit<CheckboxProps, "indeterminate" | "role">;

/**
 * An on/off control. It is a native checkbox with `role="switch"`, which
 * browsers and screen readers announce as "switch, on/off". Space toggles it.
 */
export const Switch = forwardRef<HTMLInputElement, SwitchProps>(
  function Switch(props, ref) {
    return <Checkbox {...props} ref={ref} role="switch" />;
  },
);
