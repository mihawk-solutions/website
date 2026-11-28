"use client";

import { createItemContext } from "@/lib/createItemContext";
import type { ItemProviderProps } from "@/lib/types";
import type { ProjectTypeOption } from "../../types";
import type { MultiSelectOptionCheckboxProps, MultiSelectOptionListProps } from "./types";

const { ItemProvider, useItem } = createItemContext<ProjectTypeOption>("MultiSelectOption");

function Root({ item, children }: ItemProviderProps<ProjectTypeOption>) {
  return (
    <ItemProvider item={item}>
      <li>{children}</li>
    </ItemProvider>
  );
}

/** Native checkbox + label, so keyboard and screen-reader behavior come for free. */
function Checkbox({ checked, onToggle }: MultiSelectOptionCheckboxProps) {
  const { value, label } = useItem();
  return (
    <label className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] font-normal hover:bg-ivory">
      <input
        type="checkbox"
        checked={checked}
        onChange={() => onToggle(value)}
        className="size-4 cursor-pointer accent-navy"
      />
      {label}
    </label>
  );
}

export const MultiSelectOption = { Root, Checkbox };

export function MultiSelectOptionList({ options, selected, onToggle }: MultiSelectOptionListProps) {
  return (
    <ul>
      {options.map((option) => (
        <MultiSelectOption.Root key={option.value} item={option}>
          <MultiSelectOption.Checkbox checked={selected.includes(option.value)} onToggle={onToggle} />
        </MultiSelectOption.Root>
      ))}
    </ul>
  );
}
