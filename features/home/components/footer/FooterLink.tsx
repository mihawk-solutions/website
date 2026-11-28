"use client";

import { createItemContext } from "@/lib/createItemContext";
import type { ItemProviderProps } from "@/lib/types";
import type { FooterLinkItem } from "../../types";
import type { FooterLinkListProps } from "./types";

const { ItemProvider, useItem } = createItemContext<FooterLinkItem>("FooterLink");

function Root({ item, children }: ItemProviderProps<FooterLinkItem>) {
  return (
    <ItemProvider item={item}>
      <li>{children}</li>
    </ItemProvider>
  );
}

function Anchor() {
  const { href, label } = useItem();
  return (
    <a href={href} className="text-mist-dim no-underline hover:text-ivory">
      {label}
    </a>
  );
}

export const FooterLink = { Root, Anchor };

export function FooterLinkList({ links }: FooterLinkListProps) {
  return (
    <ul>
      {links.map((link) => (
        <FooterLink.Root key={link.id} item={link}>
          <FooterLink.Anchor />
        </FooterLink.Root>
      ))}
    </ul>
  );
}
