import type { MouseEvent, RefObject } from "react";
import type { LanguageCode } from "../../types";

export type NavVariant = "desktop" | "mobile";

export interface NavItemLinkProps {
  variant: NavVariant;
}

export interface NavItemListProps {
  variant: NavVariant;
}

export interface LanguageControl {
  active: LanguageCode;
  select: (code: LanguageCode) => void;
}

export interface LanguageSwitchProps {
  language: LanguageControl;
  className?: string;
}

export interface LanguageButtonProps {
  language: LanguageControl;
}

export interface MenuButtonProps {
  isOpen: boolean;
  menuId: string;
  onToggle: () => void;
  buttonRef: RefObject<HTMLButtonElement | null>;
}

export interface MobileMenuProps {
  isOpen: boolean;
  menuId: string;
  onMenuClick: (event: MouseEvent<HTMLElement>) => void;
  language: LanguageControl;
}
