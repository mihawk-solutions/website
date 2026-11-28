import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { MOTION } from "@/config/motion";
import { HEADER_CTA_HREF } from "../../data/header";
import { LanguageSwitch } from "./LanguageSwitch";
import { NavItemList } from "./NavItem";
import type { MobileMenuProps } from "./types";

const TIMING = { duration: MOTION.duration.fast, ease: MOTION.ease };

/**
 * Collapsed navigation for small screens: it slides open and closed. Any link click (via `onMenuClick`)
 * and the Escape key close it. The panel is only in the page while it is open (or finishing its exit).
 */
export function MobileMenu({ isOpen, menuId, onMenuClick, language }: MobileMenuProps) {
  const t = useTranslations("header");

  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <m.div
          key="mobile-menu"
          id={menuId}
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={TIMING}
          onClick={onMenuClick}
          className="overflow-hidden border-t border-line bg-ivory lg:hidden"
        >
          <div className="px-5 pt-3 pb-5 sm:px-8">
            <nav aria-label={t("mobileNavLabel")}>
              <NavItemList variant="mobile" />
            </nav>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <LanguageSwitch language={language} />
              <ButtonLink href={HEADER_CTA_HREF} variant="navy" size="md" className="flex-1">
                {t("cta")}
              </ButtonLink>
            </div>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
