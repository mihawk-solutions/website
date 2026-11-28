"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useTranslations } from "next-intl";
import { Icon } from "@/components/ui/Icon";
import { MOTION } from "@/config/motion";
import { createItemContext } from "@/lib/createItemContext";
import type { ItemProviderProps } from "@/lib/types";
import type { ProjectTypeOption } from "../../types";
import type { MultiSelectChipListProps, MultiSelectChipRemoveProps } from "./types";

const { ItemProvider, useItem } = createItemContext<ProjectTypeOption>("MultiSelectChip");

const POP = { initial: { opacity: 0, scale: 0.9 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 0.9 } };
const TIMING = { duration: MOTION.duration.fast, ease: MOTION.ease };

function Root({ item, children }: ItemProviderProps<ProjectTypeOption>) {
  return (
    <ItemProvider item={item}>
      <m.li
        {...POP}
        transition={TIMING}
        className="inline-flex items-center gap-1 rounded-full bg-navy py-1 ps-3 pe-1.5 text-sm font-semibold text-ivory"
      >
        {children}
      </m.li>
    </ItemProvider>
  );
}

function Label() {
  return <span>{useItem().label}</span>;
}

function Remove({ onRemove }: MultiSelectChipRemoveProps) {
  const t = useTranslations("contact.projectTypes");
  const { value, label } = useItem();
  return (
    <button
      type="button"
      aria-label={t("remove", { label })}
      onClick={() => onRemove(value)}
      className="flex size-6 cursor-pointer items-center justify-center rounded-full text-ivory hover:bg-navy-soft-3 hover:text-gold"
    >
      <Icon name="close" className="size-3.5" />
    </button>
  );
}

export const MultiSelectChip = { Root, Label, Remove };

/** The selected values, shown as removable chips inside the field. */
export function MultiSelectChipList({ options, onRemove }: MultiSelectChipListProps) {
  const t = useTranslations("contact.projectTypes");

  return (
    <ul aria-label={t("selectedLabel")} className="flex flex-wrap gap-2">
      <AnimatePresence initial={false}>
        {options.map((option) => (
          <MultiSelectChip.Root key={option.value} item={option}>
            <MultiSelectChip.Label />
            <MultiSelectChip.Remove onRemove={onRemove} />
          </MultiSelectChip.Root>
        ))}
      </AnimatePresence>
    </ul>
  );
}
