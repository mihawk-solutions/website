import type { ProductDef } from "../types";
import { OWNER_CONTENT } from "./owner-content";

/** Tags and descriptions come from messages: `products.items.<id>`. Product names are brand names. */
export const PRODUCTS: ProductDef[] = [
  {
    id: "dental",
    name: "Mihawk Dental",
    href: "https://dental.mihawksolutions.com",
    displayUrl: "dental.mihawksolutions.com",
    tone: "dark",
    screenshotSrc: OWNER_CONTENT.productScreenshots.dental,
  },
  {
    id: "inventory",
    name: "Mihawk Inventory",
    href: "https://inventory.mihawksolutions.com",
    displayUrl: "inventory.mihawksolutions.com",
    tone: "light",
    screenshotSrc: OWNER_CONTENT.productScreenshots.inventory,
  },
];
