import { edition } from "./edition.ts";
import { buttons, checkboxes, radios, switches } from "./controls.ts";
import { backgrounds, fields, rules, textareas } from "./surfaces.ts";
import { typeset } from "./typeset.ts";
import { disclosure, feedback, motion, segments, showcase } from "./interactive.ts";
import type { Variant } from "./types.ts";

export { categories, groups } from "./types.ts";
export type { CatId, Variant } from "./types.ts";

export const variants: Variant[] = [
  ...buttons,
  ...checkboxes,
  ...switches,
  ...radios,
  ...segments,
  ...fields,
  ...textareas,
  ...rules,
  ...backgrounds,
  ...typeset,
  ...disclosure,
  ...feedback,
  ...motion,
  ...showcase,
  ...edition,
];
