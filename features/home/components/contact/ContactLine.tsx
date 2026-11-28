"use client";

import { createItemContext } from "@/lib/createItemContext";
import type { ItemProviderProps } from "@/lib/types";
import type { ContactLineItem } from "../../types";
import type { ContactLineListProps } from "./types";

const { ItemProvider, useItem } = createItemContext<ContactLineItem>("ContactLine");

function Root({ item, children }: ItemProviderProps<ContactLineItem>) {
  return (
    <ItemProvider item={item}>
      <li>{children}</li>
    </ItemProvider>
  );
}

/** Plain text, or a mailto:/tel: link when the owner has filled in a real value. */
function Text() {
  const { text, href, ltr } = useItem();
  const dir = ltr ? "ltr" : undefined;

  if (!href) return <span dir={dir}>{text}</span>;
  return (
    <a href={href} dir={dir} className="font-semibold text-navy underline underline-offset-4">
      {text}
    </a>
  );
}

export const ContactLine = { Root, Text };

export function ContactLineList({ items }: ContactLineListProps) {
  return (
    <ul className="mt-1.5 text-[15px] leading-[1.8]">
      {items.map((item) => (
        <ContactLine.Root key={item.id} item={item}>
          <ContactLine.Text />
        </ContactLine.Root>
      ))}
    </ul>
  );
}
