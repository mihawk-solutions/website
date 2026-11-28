"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useTranslations } from "next-intl";
import { Icon } from "@/components/ui/Icon";
import { MOTION } from "@/config/motion";
import { cn } from "@/lib/cn";
import { useMultiSelect } from "../../hooks/useMultiSelect";
import { useFormFieldMeta } from "./form-field-context";
import { MultiSelectChipList } from "./MultiSelectChip";
import { MultiSelectOptionList } from "./MultiSelectOption";
import type { MultiSelectProps } from "./types";

const TIMING = { duration: MOTION.duration.fast, ease: MOTION.ease };

/**
 * Multiple-choice project type. The field shows the current selection as removable chips (they pop
 * in and out); the trigger opens a panel of checkboxes that fades in. Must be rendered inside
 * <FormField.Root>.
 */
export function MultiSelect({ options, value, onToggle }: MultiSelectProps) {
  const t = useTranslations("contact.projectTypes");
  const { id, name, error, errorId } = useFormFieldMeta();
  const { isOpen, panelId, containerRef, triggerRef, toggle, handleBlur, handleRemove } =
    useMultiSelect(onToggle);
  const selected = options.filter((option) => value.includes(option.value));

  return (
    <div ref={containerRef} onBlur={handleBlur} className="relative">
      <div
        className={cn(
          "flex min-h-[50px] flex-col gap-2 rounded-[10px] border bg-paper p-2",
          error ? "border-danger" : "border-line-strong",
        )}
      >
        <AnimatePresence initial={false}>
          {selected.length > 0 && (
            <m.div key="chips" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={TIMING}>
              <MultiSelectChipList options={selected} onRemove={handleRemove} />
            </m.div>
          )}
        </AnimatePresence>
        <button
          ref={triggerRef}
          id={id}
          name={name}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          aria-describedby={error ? errorId : undefined}
          onClick={toggle}
          className="flex cursor-pointer items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-start text-slate"
        >
          {selected.length > 0 ? t("addMore") : t("placeholder")}
          <Icon
            name="chevron"
            className={cn("size-5 transition-transform motion-reduce:transition-none", isOpen && "rotate-180")}
          />
        </button>
      </div>
      <AnimatePresence initial={false}>
        {isOpen && (
          <m.div
            key="panel"
            id={panelId}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={TIMING}
            className="absolute inset-x-0 top-full z-10 mt-1 rounded-[10px] border border-line-strong bg-paper p-1.5 shadow-lift"
          >
            <MultiSelectOptionList options={options} selected={value} onToggle={onToggle} />
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
