"use client";

import { createContext, useContext } from "react";
import type { ItemProviderProps } from "./types";

/**
 * Builds the Provider/hook pair used by every compound list-item component.
 * The provider holds the item's data; sub-components read it with `useItem`.
 */
export function createItemContext<T>(name: string) {
  const ItemContext = createContext<T | null>(null);
  ItemContext.displayName = `${name}Context`;

  function ItemProvider({ item, children }: ItemProviderProps<T>) {
    return <ItemContext.Provider value={item}>{children}</ItemContext.Provider>;
  }

  function useItem(): T {
    const item = useContext(ItemContext);
    if (item === null) {
      throw new Error(`${name} sub-components must be rendered inside <${name}.Root>`);
    }
    return item;
  }

  return { ItemProvider, useItem } as const;
}
