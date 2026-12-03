import {
  createContext,
  forwardRef,
  useContext,
  useId,
  useState,
  type ComponentPropsWithoutRef,
} from "react";

type RadioGroupContextValue = {
  name: string;
  value: string | undefined;
  disabled: boolean;
  required: boolean;
  select: (value: string) => void;
};

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

function useRadioGroup(): RadioGroupContextValue {
  const context = useContext(RadioGroupContext);
  if (!context) {
    throw new Error("RadioGroup.Item must be used inside RadioGroup.Root.");
  }
  return context;
}

export type RadioGroupRootProps = Omit<
  ComponentPropsWithoutRef<"div">,
  "defaultValue" | "onChange" | "role"
> & {
  /** Selected value. Use with `onValueChange` for controlled mode. */
  value?: string;
  /** Initially selected value for uncontrolled mode. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  required?: boolean;
  /** Form field name. A unique one is generated if you omit it. */
  name?: string;
};

/**
 * Groups radio items and owns the selected value. Give it an accessible name
 * with `aria-label` or `aria-labelledby`.
 */
const RadioGroupRoot = forwardRef<HTMLDivElement, RadioGroupRootProps>(
  function RadioGroupRoot(
    { value, defaultValue, onValueChange, disabled = false, required = false, name, ...props },
    ref,
  ) {
    const generatedName = useId();
    const [internalValue, setInternalValue] = useState(defaultValue);
    const isControlled = value !== undefined;

    function select(next: string) {
      if (!isControlled) setInternalValue(next);
      onValueChange?.(next);
    }

    return (
      <RadioGroupContext.Provider
        value={{
          name: name ?? generatedName,
          value: isControlled ? value : internalValue,
          disabled,
          required,
          select,
        }}
      >
        <div {...props} ref={ref} role="radiogroup" aria-required={required || undefined} />
      </RadioGroupContext.Provider>
    );
  },
);

export type RadioGroupItemProps = Omit<
  ComponentPropsWithoutRef<"input">,
  "type" | "checked" | "defaultChecked" | "name" | "value" | "onChange"
> & {
  value: string;
};

/**
 * A native `<input type="radio">` sharing one `name` with its siblings, so the
 * browser provides arrow-key movement and a single tab stop for the group.
 */
const RadioGroupItem = forwardRef<HTMLInputElement, RadioGroupItemProps>(
  function RadioGroupItem({ value, disabled, ...props }, ref) {
    const group = useRadioGroup();
    return (
      <input
        {...props}
        ref={ref}
        type="radio"
        name={group.name}
        value={value}
        checked={group.value === value}
        disabled={group.disabled || disabled}
        required={group.required}
        onChange={() => group.select(value)}
      />
    );
  },
);

export const RadioGroup = { Root: RadioGroupRoot, Item: RadioGroupItem } as const;
