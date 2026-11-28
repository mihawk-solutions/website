"use client";

import { cn } from "@/lib/cn";
import { RevealList } from "@/components/motion/RevealList";
import { createItemContext } from "@/lib/createItemContext";
import type { ItemProviderProps } from "@/lib/types";
import type { ProcessStepItem } from "../../types";
import type { ProcessStepListProps } from "./types";

const { ItemProvider, useItem } = createItemContext<ProcessStepItem>("ProcessStep");

function Root({ item, children }: ItemProviderProps<ProcessStepItem>) {
  return (
    <ItemProvider item={item}>
      <li className="flex flex-col gap-3">{children}</li>
    </ItemProvider>
  );
}

/** Step number in a circle, followed by the gold connecting line (omitted on the final step). */
function Marker() {
  const { step, isFinal } = useItem();
  return (
    <div className="flex items-center gap-3">
      <span
        className={cn(
          "flex size-11 shrink-0 items-center justify-center rounded-full font-mono font-medium",
          isFinal ? "bg-gold text-navy" : "bg-navy text-gold",
        )}
      >
        {step}
      </span>
      {!isFinal && <span aria-hidden="true" className="h-0.5 flex-1 bg-linear-to-r from-gold to-line rtl:bg-linear-to-l" />}
    </div>
  );
}

function Title() {
  return <h3 className="mt-1.5 text-xl font-extrabold">{useItem().title}</h3>;
}

function Description() {
  return <p className="text-[15px] leading-relaxed text-slate">{useItem().description}</p>;
}

export const ProcessStep = { Root, Marker, Title, Description };

export function ProcessStepList({ items }: ProcessStepListProps) {
  return (
    <RevealList ordered className="auto-grid gap-7 [--min:240px]">
      {items.map((item) => (
        <ProcessStep.Root key={item.id} item={item}>
          <ProcessStep.Marker />
          <ProcessStep.Title />
          <ProcessStep.Description />
        </ProcessStep.Root>
      ))}
    </RevealList>
  );
}
