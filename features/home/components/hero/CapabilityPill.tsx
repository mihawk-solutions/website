"use client";

import { createItemContext } from "@/lib/createItemContext";
import type { ItemProviderProps } from "@/lib/types";
import type { CapabilityItem } from "../../types";
import type { CapabilityPillListProps } from "./types";

const { ItemProvider, useItem } = createItemContext<CapabilityItem>("CapabilityPill");

function Root({ item, children }: ItemProviderProps<CapabilityItem>) {
  return (
    <ItemProvider item={item}>
      <li className="rounded-full border border-navy-soft-3 px-3.5 py-[7px]">{children}</li>
    </ItemProvider>
  );
}

function Label() {
  return <>{useItem().label}</>;
}

export const CapabilityPill = { Root, Label };

export function CapabilityPillList({ items, label }: CapabilityPillListProps) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2.5 pt-2.5 font-mono text-[13px] text-mist">
      {items.map((item) => (
        <CapabilityPill.Root key={item.id} item={item}>
          <CapabilityPill.Label />
        </CapabilityPill.Root>
      ))}
    </ul>
  );
}
