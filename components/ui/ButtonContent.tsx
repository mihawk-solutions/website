import { Icon } from "./Icon";
import type { ButtonContentProps } from "./types";

export function ButtonContent({ icon, children }: ButtonContentProps) {
  return (
    <>
      {icon && <Icon name={icon} className="size-5 shrink-0" />}
      {children}
    </>
  );
}
