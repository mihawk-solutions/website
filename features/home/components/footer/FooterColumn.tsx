"use client";

import { createItemContext } from "@/lib/createItemContext";
import type { ItemProviderProps } from "@/lib/types";
import type { FooterColumnItem } from "../../types";
import { FooterLinkList } from "./FooterLink";
import type { FooterColumnListProps } from "./types";

const { ItemProvider, useItem } = createItemContext<FooterColumnItem>("FooterColumn");

function Root({ item, children }: ItemProviderProps<FooterColumnItem>) {
  return (
    <ItemProvider item={item}>
      <li>{children}</li>
    </ItemProvider>
  );
}

function Title() {
  return <h3 className="text-[15px] leading-[2.1] font-bold text-ivory">{useItem().title}</h3>;
}

function Links() {
  return <FooterLinkList links={useItem().links} />;
}

export const FooterColumn = { Root, Title, Links };

export function FooterColumnList({ columns }: FooterColumnListProps) {
  return (
    <ul className="flex flex-wrap gap-16 text-[15px] leading-[2.1]">
      {columns.map((column) => (
        <FooterColumn.Root key={column.id} item={column}>
          <FooterColumn.Title />
          <FooterColumn.Links />
        </FooterColumn.Root>
      ))}
    </ul>
  );
}
