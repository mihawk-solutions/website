"use client";

import { RevealList } from "@/components/motion/RevealList";
import { createItemContext } from "@/lib/createItemContext";
import type { ItemProviderProps } from "@/lib/types";
import type { PillarItem } from "../../types";
import type { PillarListProps } from "./types";

const { ItemProvider, useItem } = createItemContext<PillarItem>("Pillar");

function Root({ item, children }: ItemProviderProps<PillarItem>) {
  return (
    <ItemProvider item={item}>
      <li className="border-t-2 border-gold pt-[18px]">{children}</li>
    </ItemProvider>
  );
}

function Title() {
  return <h3 className="mb-2 text-lg font-extrabold">{useItem().title}</h3>;
}

function Description() {
  return <p className="text-[15px] leading-relaxed text-mist">{useItem().description}</p>;
}

export const Pillar = { Root, Title, Description };

export function PillarList({ items }: PillarListProps) {
  return (
    <RevealList className="auto-grid gap-6 [--min:220px]">
      {items.map((item) => (
        <Pillar.Root key={item.id} item={item}>
          <Pillar.Title />
          <Pillar.Description />
        </Pillar.Root>
      ))}
    </RevealList>
  );
}
