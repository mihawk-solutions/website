"use client";

import { useTranslations } from "next-intl";
import { cn } from "@/lib/cn";
import { createItemContext } from "@/lib/createItemContext";
import type { ItemProviderProps } from "@/lib/types";
import { LANGUAGES } from "../../data/header";
import type { LanguageOption } from "../../types";
import type { LanguageButtonProps, LanguageSwitchProps } from "./types";

const { ItemProvider, useItem } = createItemContext<LanguageOption>("LanguageOption");

function Root({ item, children }: ItemProviderProps<LanguageOption>) {
  return <ItemProvider item={item}>{children}</ItemProvider>;
}

function Button({ language }: LanguageButtonProps) {
  const { code, label, name } = useItem();
  const isActive = language.active === code;

  return (
    <button
      type="button"
      lang={code}
      title={name}
      aria-pressed={isActive}
      onClick={() => language.select(code)}
      className={cn(
        "cursor-pointer px-3 py-2 text-[13px] transition-colors",
        isActive ? "bg-navy font-bold text-ivory" : "bg-transparent text-navy hover:bg-sand",
        code === "ar" && "text-sm",
      )}
    >
      {label}
    </button>
  );
}

export const LanguageOptionItem = { Root, Button };

/** EN | عربي switch: navigates to the same page in the other language (see hooks/useLanguage.ts). */
export function LanguageSwitch({ language, className }: LanguageSwitchProps) {
  const t = useTranslations("header");

  return (
    <div
      role="group"
      aria-label={t("languageLabel")}
      className={cn("flex overflow-hidden rounded-lg border border-line-strong", className)}
    >
      {LANGUAGES.map((option) => (
        <LanguageOptionItem.Root key={option.code} item={option}>
          <LanguageOptionItem.Button language={language} />
        </LanguageOptionItem.Root>
      ))}
    </div>
  );
}
