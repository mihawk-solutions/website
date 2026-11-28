"use client";

import { createItemContext } from "@/lib/createItemContext";
import type { ItemProviderProps } from "@/lib/types";
import type { CodeLineItem, CodeTone } from "../../types";
import type { CodeLineListProps } from "./types";

const { ItemProvider, useItem } = createItemContext<CodeLineItem>("CodeLine");

const TONES: Record<CodeTone, string> = {
  comment: "text-mist-dim",
  keyword: "text-gold",
  string: "text-mint",
  plain: "",
};

function Root({ item, children }: ItemProviderProps<CodeLineItem>) {
  return (
    <ItemProvider item={item}>
      <span className="block">{children}</span>
    </ItemProvider>
  );
}

function Tokens() {
  const { tokens } = useItem();
  return (
    <>
      {tokens.map((token, index) => (
        <span key={`${index}-${token.text}`} className={TONES[token.tone]}>
          {token.text}
        </span>
      ))}
    </>
  );
}

export const CodeLine = { Root, Tokens };

export function CodeLineList({ lines }: CodeLineListProps) {
  return (
    <>
      {lines.map((line) => (
        <CodeLine.Root key={line.id} item={line}>
          <CodeLine.Tokens />
        </CodeLine.Root>
      ))}
    </>
  );
}
