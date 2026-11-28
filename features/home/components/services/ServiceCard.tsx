"use client";

import { CutCornerCard } from "@/components/ui/CutCornerCard";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import { RevealList } from "@/components/motion/RevealList";
import { createItemContext } from "@/lib/createItemContext";
import type { ItemProviderProps } from "@/lib/types";
import type { ServiceItem } from "../../types";
import type { ServiceCardListProps } from "./types";

const { ItemProvider, useItem } = createItemContext<ServiceItem>("ServiceCard");

function Root({ item, children }: ItemProviderProps<ServiceItem>) {
  return (
    <ItemProvider item={item}>
      <li>
        <CutCornerCard tone={item.tone}>{children}</CutCornerCard>
      </li>
    </ItemProvider>
  );
}

function Header() {
  const { icon, tag, tone } = useItem();
  const isDark = tone === "dark";

  return (
    <div className="flex items-center justify-between">
      <span
        className={cn(
          "flex size-[50px] items-center justify-center rounded-xl",
          isDark ? "bg-gold text-navy" : "bg-navy text-gold",
        )}
      >
        <Icon name={icon} />
      </span>
      <span className={cn("font-mono text-[13px]", isDark ? "text-gold" : "text-gold-ink")}>{tag}</span>
    </div>
  );
}

function Title() {
  return <h3 className="mt-2 text-[21px] font-extrabold">{useItem().title}</h3>;
}

function Description() {
  const { description, tone } = useItem();
  return (
    <p className={cn("text-[15px] leading-relaxed", tone === "dark" ? "text-mist" : "text-slate")}>
      {description}
    </p>
  );
}

export const ServiceCard = { Root, Header, Title, Description };

export function ServiceCardList({ items }: ServiceCardListProps) {
  return (
    <RevealList className="auto-grid gap-[18px] [--min:300px]">
      {items.map((item) => (
        <ServiceCard.Root key={item.id} item={item}>
          <ServiceCard.Header />
          <ServiceCard.Title />
          <ServiceCard.Description />
        </ServiceCard.Root>
      ))}
    </RevealList>
  );
}
