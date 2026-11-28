import { notFound } from "next/navigation";

/** Unknown paths under a valid locale (e.g. /en/nope) render the localized not-found page. */
export default function CatchAllPage() {
  notFound();
}
