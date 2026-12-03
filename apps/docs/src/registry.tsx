import type { ComponentType } from "react";
import {
  ButtonPreview,
  CheckboxPreview,
  InputPreview,
  RadioGroupPreview,
  SeparatorPreview,
  SwitchPreview,
  TextareaPreview,
  type PreviewProps,
} from "./previews";
import type { KeyRow, PropRow } from "./ui";

export type Entry = {
  slug: string;
  name: string;
  summary: string;
  Preview: ComponentType<PreviewProps>;
  usage: string;
  props: PropRow[];
  keys: KeyRow[];
  notes: string[];
  styling: string;
};

const common = {
  className: ["className, style", "none", "Editio sets neither."] as PropRow,
  rest: ["Everything else", "", "Any native attribute, aria-*, data-* or event handler."] as PropRow,
};

export const entries: Entry[] = [
  {
    slug: "button",
    name: "Button",
    summary: "A native button with no styling and one safe default.",
    Preview: ButtonPreview,
    usage: `import { Button } from "@editio-ui/react";

<Button className="save" onClick={save}>
  Save changes
</Button>`,
    props: [
      ["type", '"button"', 'Use "submit" or "reset" inside forms. The native default is "submit".'],
      ["disabled", "false", "Native behavior: not focusable, ignores clicks."],
      common.className,
      common.rest,
    ],
    keys: [
      ["Tab", "Moves focus to the button. A disabled button is skipped."],
      ["Enter or Space", "Activates the focused button."],
    ],
    notes: ["Give an icon-only button an aria-label."],
    styling: `.save:hover { }
.save:focus-visible { outline: 3px solid; }
.save:active { }
.save:disabled { opacity: 0.4; }`,
  },
  {
    slug: "checkbox",
    name: "Checkbox",
    summary: "A native checkbox with controlled state and a mixed state.",
    Preview: CheckboxPreview,
    usage: `import { Checkbox } from "@editio-ui/react";

const [agreed, setAgreed] = useState(false);

<label>
  <Checkbox checked={agreed} onCheckedChange={setAgreed} />
  I agree to the terms
</label>`,
    props: [
      ["checked", "", "Controlled state. Use with onCheckedChange."],
      ["defaultChecked", "false", "Starting state when uncontrolled."],
      ["onCheckedChange", "", "Called with the new boolean."],
      ["indeterminate", "false", "Shows the mixed state, for a parent of partly selected items."],
      common.className,
      common.rest,
    ],
    keys: [
      ["Tab", "Moves focus to the checkbox."],
      ["Space", "Toggles it."],
    ],
    notes: [
      "It is a real input, so label association and form submission work with no extra code.",
      "Wrap it in a label or connect one with htmlFor so it has a name.",
    ],
    styling: `.box { appearance: none; width: 1.4rem; height: 1.4rem; }
.box:checked { background: black; }
.box:indeterminate { background: gray; }
.box:focus-visible { outline: 3px solid; }
.box:disabled { opacity: 0.4; }`,
  },
  {
    slug: "switch",
    name: "Switch",
    summary: "An on and off control, announced as a switch.",
    Preview: SwitchPreview,
    usage: `import { Switch } from "@editio-ui/react";

<label>
  <Switch checked={on} onCheckedChange={setOn} />
  Airplane mode
</label>`,
    props: [
      ["checked", "", "Controlled state. Use with onCheckedChange."],
      ["defaultChecked", "false", "Starting state when uncontrolled."],
      ["onCheckedChange", "", "Called with the new boolean."],
      common.className,
      common.rest,
    ],
    keys: [
      ["Tab", "Moves focus to the switch."],
      ["Space", "Turns it on or off."],
    ],
    notes: [
      "A native checkbox with role=\"switch\", so screen readers say on or off instead of checked.",
      "The track and knob are yours to draw with CSS.",
    ],
    styling: `.track { appearance: none; width: 2.8rem; height: 1.5rem; }
.track::before { content: ""; /* the knob */ }
.track:checked { background: black; }
.track:checked::before { transform: translateX(1.3rem); }`,
  },
  {
    slug: "radio-group",
    name: "Radio Group",
    summary: "One choice from a set, with arrow-key movement built in.",
    Preview: RadioGroupPreview,
    usage: `import { RadioGroup } from "@editio-ui/react";

<RadioGroup.Root aria-label="Plan" value={plan} onValueChange={setPlan}>
  <label><RadioGroup.Item value="team" /> Team</label>
  <label><RadioGroup.Item value="studio" /> Studio</label>
</RadioGroup.Root>`,
    props: [
      ["Root: value", "", "Controlled selection. Use with onValueChange."],
      ["Root: defaultValue", "", "Starting selection when uncontrolled."],
      ["Root: onValueChange", "", "Called with the chosen item's value."],
      ["Root: disabled", "false", "Disables every item."],
      ["Root: name", "generated", "Form field name."],
      ["Item: value", "required", "The value this item stands for."],
      common.className,
      common.rest,
    ],
    keys: [
      ["Tab", "Moves focus into the group, onto the selected item (or the first)."],
      ["Arrow Down or Right", "Selects the next item."],
      ["Arrow Up or Left", "Selects the previous item."],
    ],
    notes: [
      "Items share one name, so the browser does the arrow keys and the single tab stop.",
      "Name the group with aria-label or aria-labelledby.",
    ],
    styling: `.dot { appearance: none; border-radius: 50%; }
.dot:checked::after { content: ""; /* the filled centre */ }
.dot:focus-visible { outline: 3px solid; }`,
  },
  {
    slug: "input",
    name: "Input",
    summary: "A native text field that reports its value as a string.",
    Preview: InputPreview,
    usage: `import { Input } from "@editio-ui/react";

<label htmlFor="email">Email</label>
<Input id="email" type="email" value={email} onValueChange={setEmail} />`,
    props: [
      ["value", "", "Controlled text. Use with onValueChange."],
      ["defaultValue", "", "Starting text when uncontrolled."],
      ["onValueChange", "", "Called with the new string."],
      ["type", "text", "Any native input type."],
      common.className,
      common.rest,
    ],
    keys: [["Tab", "Moves focus into and out of the field."]],
    notes: [
      "Always give it a label. A placeholder is not a name.",
      "readOnly and disabled use the native behavior.",
    ],
    styling: `.field { border: 0; border-bottom: 2px solid; }
.field:focus-visible { border-color: blue; }
.field:disabled { opacity: 0.4; }
.field:invalid { border-color: red; }`,
  },
  {
    slug: "textarea",
    name: "Textarea",
    summary: "A native multiline field that reports its value as a string.",
    Preview: TextareaPreview,
    usage: `import { Textarea } from "@editio-ui/react";

<label htmlFor="note">Note</label>
<Textarea id="note" value={note} onValueChange={setNote} rows={3} />`,
    props: [
      ["value", "", "Controlled text. Use with onValueChange."],
      ["defaultValue", "", "Starting text when uncontrolled."],
      ["onValueChange", "", "Called with the new string."],
      common.className,
      common.rest,
    ],
    keys: [
      ["Tab", "Moves focus into and out of the field."],
      ["Enter", "Adds a new line."],
    ],
    notes: ["Always give it a label.", "Use maxLength for a limit and show the count yourself."],
    styling: `.area { border: 2px solid; padding: 0.75rem; resize: vertical; }
.area:focus-visible { outline: 3px solid; }`,
  },
  {
    slug: "separator",
    name: "Separator",
    summary: "A dividing line that draws nothing until you style it.",
    Preview: SeparatorPreview,
    usage: `import { Separator } from "@editio-ui/react";

<Separator />
<Separator orientation="vertical" />
<Separator decorative />`,
    props: [
      ["orientation", '"horizontal"', 'Use "vertical" between inline items.'],
      ["decorative", "false", "Set it when the line carries no meaning, so screen readers skip it."],
      common.className,
      common.rest,
    ],
    keys: [["None", "A separator is not interactive."]],
    notes: [
      "A meaningful horizontal one is a native hr. Vertical and decorative ones are a div with the right role.",
      "Bare, a vertical separator is invisible. The line is yours to draw.",
    ],
    styling: `hr.line { border: 0; border-top: 1px solid; }
.vline { width: 1px; height: 1.5rem; background: currentColor; }`,
  },
];
