import { useTranslations } from "next-intl";
import { Icon } from "@/components/ui/Icon";
import type { MenuButtonProps } from "./types";

export function MenuButton({ isOpen, menuId, onToggle, buttonRef }: MenuButtonProps) {
  const t = useTranslations("header");

  return (
    <button
      ref={buttonRef}
      type="button"
      aria-expanded={isOpen}
      aria-controls={menuId}
      aria-label={isOpen ? t("closeMenu") : t("openMenu")}
      onClick={onToggle}
      className="flex size-11 cursor-pointer items-center justify-center rounded-[10px] bg-navy text-ivory lg:hidden"
    >
      <Icon name={isOpen ? "close" : "menu"} className="size-5 rtl:-scale-x-100" />
    </button>
  );
}
