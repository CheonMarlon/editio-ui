import type { HTMLAttributes } from "react";

export type SeparatorProps = Omit<HTMLAttributes<HTMLElement>, "role"> & {
  /** Defaults to "horizontal". */
  orientation?: "horizontal" | "vertical";
  /**
   * Set when the line is only visual and carries no meaning. Screen readers
   * then ignore it.
   */
  decorative?: boolean;
};

/**
 * A dividing line between content.
 *
 * A meaningful horizontal separator renders a native `<hr>`. A vertical or
 * decorative one renders a `<div>`, because `<hr>` has no vertical form and
 * cannot be made decorative. Editio draws nothing; you style the line.
 */
export function Separator({
  orientation = "horizontal",
  decorative = false,
  ...props
}: SeparatorProps) {
  if (decorative) return <div {...props} role="none" />;
  if (orientation === "horizontal") return <hr {...props} />;
  return <div {...props} role="separator" aria-orientation="vertical" />;
}
