import { ButtonContent } from "./ButtonContent";
import { buttonStyles } from "./buttonStyles";
import type { ButtonLinkProps } from "./types";

const EXTERNAL_URL = /^https?:\/\//;

/** CTA rendered as a real anchor. Absolute URLs open in a new tab with a safe `rel`. */
export function ButtonLink({
  href,
  variant = "navy",
  size = "lg",
  icon,
  className,
  children,
}: ButtonLinkProps) {
  const isExternal = EXTERNAL_URL.test(href);

  return (
    <a
      href={href}
      className={buttonStyles(variant, size, className)}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <ButtonContent icon={icon}>{children}</ButtonContent>
    </a>
  );
}
