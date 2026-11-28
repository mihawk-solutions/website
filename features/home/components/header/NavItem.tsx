"use client";

import { createItemContext } from "@/lib/createItemContext";
import type { ItemProviderProps } from "@/lib/types";
import { useNavLinks } from "../../hooks/useLayoutContent";
import type { NavLinkItem } from "../../types";
import type { NavItemLinkProps, NavItemListProps, NavVariant } from "./types";

const { ItemProvider, useItem } = createItemContext<NavLinkItem>("NavItem");

const LINK_STYLES: Record<NavVariant, string> = {
  desktop: "text-[15px] font-semibold text-navy no-underline hover:text-gold-ink",
  mobile: "block rounded-lg px-3 py-3 text-base font-semibold text-navy no-underline hover:bg-sand",
};

const LIST_STYLES: Record<NavVariant, string> = {
  desktop: "flex items-center gap-[30px]",
  mobile: "flex flex-col",
};

function Root({ item, children }: ItemProviderProps<NavLinkItem>) {
  return (
    <ItemProvider item={item}>
      <li>{children}</li>
    </ItemProvider>
  );
}

function Link({ variant }: NavItemLinkProps) {
  const { href, label } = useItem();
  return (
    <a href={href} className={LINK_STYLES[variant]}>
      {label}
    </a>
  );
}

export const NavItem = { Root, Link };

/** Renders the nav anchors (translated labels, hidden sections already filtered out). */
export function NavItemList({ variant }: NavItemListProps) {
  const links = useNavLinks();

  return (
    <ul className={LIST_STYLES[variant]}>
      {links.map((link) => (
        <NavItem.Root key={link.id} item={link}>
          <NavItem.Link variant={variant} />
        </NavItem.Root>
      ))}
    </ul>
  );
}
