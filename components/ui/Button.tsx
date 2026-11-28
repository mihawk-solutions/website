import { ButtonContent } from "./ButtonContent";
import { buttonStyles } from "./buttonStyles";
import type { ButtonProps } from "./types";

/** CTA rendered as a real button (form submit, disabled states). Same look as `ButtonLink`. */
export function Button({
  type = "button",
  variant = "navy",
  size = "lg",
  icon,
  disabled = false,
  children,
}: ButtonProps) {
  return (
    <button type={type} disabled={disabled} className={buttonStyles(variant, size)}>
      <ButtonContent icon={icon}>{children}</ButtonContent>
    </button>
  );
}
