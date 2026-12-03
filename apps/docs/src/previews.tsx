import { useId, useState } from "react";
import {
  Button,
  Checkbox,
  Input,
  RadioGroup,
  Separator,
  Switch,
  Textarea,
} from "@editio-ui/react";

// Every preview takes `styled`. When false, no class is passed and you see
// exactly what Editio renders on its own. The styles belong to this docs site.
export type PreviewProps = { styled: boolean };

export function ButtonPreview({ styled }: PreviewProps) {
  const [n, setN] = useState(0);
  return (
    <div className="pv">
      <div className="inline">
        <Button className={styled ? "dress-offset" : undefined} onClick={() => setN(n + 1)}>
          Save changes
        </Button>
        <Button className={styled ? "dress-offset" : undefined} disabled>
          Disabled
        </Button>
      </div>
      <p className="status" role="status">
        {n === 0 ? "Not pressed yet" : `Pressed ${n} ${n === 1 ? "time" : "times"}`}
      </p>
    </div>
  );
}

export function CheckboxPreview({ styled }: PreviewProps) {
  const cls = styled ? "ds-check" : undefined;
  const [items, setItems] = useState({ Design: true, Code: false, Ship: false });
  const keys = Object.keys(items) as Array<keyof typeof items>;
  const count = keys.filter((k) => items[k]).length;
  const all = count === keys.length;
  const some = count > 0 && !all;
  return (
    <div className="pv">
      <label className="field">
        <Checkbox
          className={cls}
          checked={all}
          indeterminate={some}
          onCheckedChange={(v) => setItems({ Design: v, Code: v, Ship: v })}
        />
        Select all
      </label>
      {keys.map((k) => (
        <label className="field indent" key={k}>
          <Checkbox
            className={cls}
            checked={items[k]}
            onCheckedChange={(v) => setItems((prev) => ({ ...prev, [k]: v }))}
          />
          {k}
        </label>
      ))}
    </div>
  );
}

export function SwitchPreview({ styled }: PreviewProps) {
  const cls = styled ? "ds-switch" : undefined;
  const [airplane, setAirplane] = useState(false);
  return (
    <div className="pv">
      <label className="field">
        <Switch className={cls} checked={airplane} onCheckedChange={setAirplane} />
        Airplane mode
      </label>
      <label className="field">
        <Switch className={cls} defaultChecked />
        Notifications
      </label>
      <label className="field">
        <Switch className={cls} disabled />
        Disabled
      </label>
      <p className="status" role="status">Airplane mode is {airplane ? "on" : "off"}</p>
    </div>
  );
}

const plans = ["Starter", "Team", "Studio"];

export function RadioGroupPreview({ styled }: PreviewProps) {
  const cls = styled ? "ds-radio" : undefined;
  const [plan, setPlan] = useState("Team");
  return (
    <div className="pv">
      <RadioGroup.Root aria-label="Plan" value={plan} onValueChange={setPlan} className="stack">
        {plans.map((p) => (
          <label className="field" key={p}>
            <RadioGroup.Item className={cls} value={p} />
            {p}
          </label>
        ))}
      </RadioGroup.Root>
      <p className="status" role="status">Selected: {plan}</p>
    </div>
  );
}

export function InputPreview({ styled }: PreviewProps) {
  const id = useId();
  const [email, setEmail] = useState("");
  return (
    <div className="pv">
      <label htmlFor={id} className="label">Email</label>
      <Input
        id={id}
        className={styled ? "ds-input" : undefined}
        type="email"
        placeholder="you@example.com"
        value={email}
        onValueChange={setEmail}
      />
      <p className="status" role="status">{email.length} characters</p>
    </div>
  );
}

export function TextareaPreview({ styled }: PreviewProps) {
  const id = useId();
  const [note, setNote] = useState("");
  return (
    <div className="pv">
      <label htmlFor={id} className="label">Note</label>
      <Textarea
        id={id}
        className={styled ? "ds-textarea" : undefined}
        rows={3}
        maxLength={140}
        placeholder="Write something short"
        value={note}
        onValueChange={setNote}
      />
      <p className="status" role="status">{note.length} of 140</p>
    </div>
  );
}

export function SeparatorPreview({ styled }: PreviewProps) {
  const cls = styled ? "ds-sep" : undefined;
  return (
    <div className="pv">
      <p className="sample">Above the line.</p>
      <Separator className={cls} />
      <p className="sample">Below the line.</p>
      <div className="inline">
        <span>Docs</span>
        <Separator orientation="vertical" className={cls} />
        <span>Guides</span>
        <Separator orientation="vertical" className={cls} />
        <span>Changelog</span>
      </div>
    </div>
  );
}
