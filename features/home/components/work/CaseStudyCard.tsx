"use client";

import { useTranslations } from "next-intl";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { RevealList } from "@/components/motion/RevealList";
import { createItemContext } from "@/lib/createItemContext";
import type { ChildrenProps, ItemProviderProps } from "@/lib/types";
import type { CaseStudyItem } from "../../types";
import type { CaseStudyCardListProps } from "./types";

const { ItemProvider, useItem } = createItemContext<CaseStudyItem>("CaseStudyCard");

function Root({ item, children }: ItemProviderProps<CaseStudyItem>) {
  return (
    <ItemProvider item={item}>
      <li>
        <article className="card-lift h-full overflow-hidden rounded-[18px] bg-paper">{children}</article>
      </li>
    </ItemProvider>
  );
}

function Media() {
  const t = useTranslations("work");
  const { name, tone, imageSrc } = useItem();
  return (
    <MediaSlot
      media={{ src: imageSrc, alt: t("previewAlt", { name }), label: t("projectImageLabel") }}
      tone={tone}
      aspect="photo"
    />
  );
}

function Body({ children }: ChildrenProps) {
  return <div className="flex flex-col gap-2 p-[26px]">{children}</div>;
}

function Meta() {
  const { clientType, year } = useItem();
  return (
    <span className="font-mono text-xs text-gold-ink">
      {clientType} · {year}
    </span>
  );
}

function Title() {
  return <h3 className="text-[22px] font-extrabold">{useItem().name}</h3>;
}

function Summary() {
  return <p className="text-[15px] leading-relaxed text-slate">{useItem().summary}</p>;
}

export const CaseStudyCard = { Root, Media, Body, Meta, Title, Summary };

export function CaseStudyCardList({ items }: CaseStudyCardListProps) {
  return (
    <RevealList className="auto-grid gap-5 [--min:300px]">
      {items.map((item) => (
        <CaseStudyCard.Root key={item.id} item={item}>
          <CaseStudyCard.Media />
          <CaseStudyCard.Body>
            <CaseStudyCard.Meta />
            <CaseStudyCard.Title />
            <CaseStudyCard.Summary />
          </CaseStudyCard.Body>
        </CaseStudyCard.Root>
      ))}
    </RevealList>
  );
}
