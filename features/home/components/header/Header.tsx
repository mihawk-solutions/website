"use client";

import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Logo } from "@/components/ui/Logo";
import { Link } from "@/services/i18n";
import { HEADER_CTA_HREF } from "../../data/header";
import { useLanguage } from "../../hooks/useLanguage";
import { useMobileMenu } from "../../hooks/useMobileMenu";
import { LanguageSwitch } from "./LanguageSwitch";
import { MenuButton } from "./MenuButton";
import { MobileMenu } from "./MobileMenu";
import { NavItemList } from "./NavItem";

/** Sticky header: logo, section anchors, EN | عربي switch, CTA — collapses to a menu button below `lg`. */
export function Header() {
  const t = useTranslations("header");
  const language = useLanguage();
  const menu = useMobileMenu();

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-ivory/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-page items-center justify-between gap-6 px-5 py-3 sm:px-8">
        <Link href="/" aria-label={t("homeLabel")} className="block">
          <Logo variant="horizontal" sizes="160px" className="block h-[52px] w-auto" />
        </Link>
        <nav aria-label={t("mainNavLabel")} className="hidden lg:block">
          <NavItemList variant="desktop" />
        </nav>
        <div className="hidden items-center gap-3.5 lg:flex">
          <LanguageSwitch language={language} />
          <ButtonLink href={HEADER_CTA_HREF} variant="navy" size="md">
            {t("cta")}
          </ButtonLink>
        </div>
        <MenuButton
          isOpen={menu.isOpen}
          menuId={menu.menuId}
          onToggle={menu.toggle}
          buttonRef={menu.buttonRef}
        />
      </div>
      <MobileMenu
        isOpen={menu.isOpen}
        menuId={menu.menuId}
        onMenuClick={menu.handleMenuClick}
        language={language}
      />
    </header>
  );
}
