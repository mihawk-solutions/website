"use client";

import { useTranslations } from "next-intl";
import { MediaSlot } from "@/components/ui/MediaSlot";
import { cn } from "@/lib/cn";
import { RevealList } from "@/components/motion/RevealList";
import { createItemContext } from "@/lib/createItemContext";
import type { ChildrenProps, ItemProviderProps } from "@/lib/types";
import type { ProductItem } from "../../types";
import type { ProductCardListProps } from "./types";

const { ItemProvider, useItem } = createItemContext<ProductItem>("ProductCard");

function Root({ item, children }: ItemProviderProps<ProductItem>) {
  return (
    <ItemProvider item={item}>
      <li>
        <article
          className={cn(
            "card-lift flex h-full flex-col overflow-hidden rounded-[20px]",
            item.tone === "dark" ? "bg-navy text-ivory" : "border border-line bg-paper",
          )}
        >
          {children}
        </article>
      </li>
    </ItemProvider>
  );
}

function Screenshot() {
  const t = useTranslations("products");
  const { name, tone, screenshotSrc } = useItem();
  return (
    <MediaSlot
      media={{
        src: screenshotSrc,
        alt: t("screenshotAlt", { name }),
        label: t("screenshotLabel"),
        caption: t("placeholderCaption", { name }),
      }}
      tone={tone}
      aspect="video"
      className="mx-5 mt-5 rounded-xl"
    />
  );
}

function Body({ children }: ChildrenProps) {
  return <div className="flex flex-col gap-3.5 px-9 pt-8 pb-9">{children}</div>;
}

function Heading() {
  const { name, tag, tone } = useItem();
  return (
    <div className="flex items-center justify-between gap-3">
      <h3 className="text-3xl font-extrabold tracking-tight">{name}</h3>
      <span
        className={cn(
          "rounded-md px-2.5 py-[5px] font-mono text-xs",
          tone === "dark" ? "bg-gold text-navy" : "bg-navy text-ivory",
        )}
      >
        {tag}
      </span>
    </div>
  );
}

function Description() {
  const { description, tone } = useItem();
  return <p className={cn("text-base leading-relaxed", tone === "dark" ? "text-mist" : "text-slate")}>{description}</p>;
}

function Link() {
  const t = useTranslations("products");
  const { href, displayUrl, tone } = useItem();
  return (
    <a
      href={href}
      className={cn(
        "font-bold no-underline hover:underline",
        tone === "dark" ? "text-gold" : "text-gold-ink",
      )}
    >
      {t("visit", { url: displayUrl })}
    </a>
  );
}

export const ProductCard = { Root, Screenshot, Body, Heading, Description, Link };

export function ProductCardList({ items }: ProductCardListProps) {
  return (
    <RevealList className="auto-grid gap-6 [--min:360px]">
      {items.map((item) => (
        <ProductCard.Root key={item.id} item={item}>
          <ProductCard.Screenshot />
          <ProductCard.Body>
            <ProductCard.Heading />
            <ProductCard.Description />
            <ProductCard.Link />
          </ProductCard.Body>
        </ProductCard.Root>
      ))}
    </RevealList>
  );
}
