"use client";

import { cn } from "@/lib/cn";
import { RevealList } from "@/components/motion/RevealList";
import { createItemContext } from "@/lib/createItemContext";
import type { ItemProviderProps } from "@/lib/types";
import type { EngagementItem } from "../../types";
import type { EngagementCardListProps } from "./types";

const { ItemProvider, useItem } = createItemContext<EngagementItem>("EngagementCard");

function Root({ item, children }: ItemProviderProps<EngagementItem>) {
  return (
    <ItemProvider item={item}>
      <li
        className={cn(
          "card-lift flex flex-col gap-3 rounded-[18px] border p-[34px]",
          item.featured ? "border-gold bg-navy-soft" : "border-navy-soft-3",
        )}
      >
        {children}
      </li>
    </ItemProvider>
  );
}

function Tag() {
  return <span className="font-mono text-[13px] text-gold">{useItem().tag}</span>;
}

function Title() {
  return <h3 className="text-2xl font-extrabold">{useItem().title}</h3>;
}

function Description() {
  return <p className="text-[15px] leading-[1.65] text-mist">{useItem().description}</p>;
}

export const EngagementCard = { Root, Tag, Title, Description };

export function EngagementCardList({ items }: EngagementCardListProps) {
  return (
    <RevealList className="auto-grid gap-5 [--min:280px]">
      {items.map((item) => (
        <EngagementCard.Root key={item.id} item={item}>
          <EngagementCard.Tag />
          <EngagementCard.Title />
          <EngagementCard.Description />
        </EngagementCard.Root>
      ))}
    </RevealList>
  );
}
