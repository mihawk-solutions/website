"use client";

import { RevealList } from "@/components/motion/RevealList";
import { useAnimatedDetails } from "@/hooks/useAnimatedDetails";
import { createItemContext } from "@/lib/createItemContext";
import type { ItemProviderProps } from "@/lib/types";
import type { FaqEntry } from "../../types";
import type { FaqItemListProps } from "./types";

const { ItemProvider, useItem } = createItemContext<FaqEntry>("FaqItem");

/**
 * Native <details>/<summary>: keyboard and screen-reader accessible, and it still works without
 * JavaScript. `useAnimatedDetails` adds the smooth open/close when motion is allowed.
 */
function Root({ item, children }: ItemProviderProps<FaqEntry>) {
  const details = useAnimatedDetails();

  return (
    <ItemProvider item={item}>
      <li>
        <details
          ref={details.ref}
          onClick={details.onClick}
          onToggle={details.onToggle}
          className="group rounded-[14px] border border-line bg-paper px-[26px] py-[22px]"
        >
          {children}
        </details>
      </li>
    </ItemProvider>
  );
}

function Question() {
  return (
    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold [&::-webkit-details-marker]:hidden">
      {useItem().question}
      <span
        aria-hidden="true"
        className="text-[26px] font-normal text-gold-ink transition-transform duration-300 group-data-[state=open]:rotate-45 motion-reduce:transition-none"
      >
        +
      </span>
    </summary>
  );
}

function Answer() {
  return (
    <div data-details-body className="overflow-hidden">
      <p className="mt-3 text-base leading-[1.7] text-slate">{useItem().answer}</p>
    </div>
  );
}

export const FaqItem = { Root, Question, Answer };

export function FaqItemList({ items }: FaqItemListProps) {
  return (
    <RevealList className="flex flex-col gap-3">
      {items.map((item) => (
        <FaqItem.Root key={item.id} item={item}>
          <FaqItem.Question />
          <FaqItem.Answer />
        </FaqItem.Root>
      ))}
    </RevealList>
  );
}
