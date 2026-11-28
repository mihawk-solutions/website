import { CodeLineList } from "./CodeLine";
import type { CodeCardProps } from "./types";

/** Code-editor window (always left-to-right, even on the Arabic page) with a blinking cursor (the blink is off under reduced motion). */
export function CodeCard({ fileName, lines }: CodeCardProps) {
  return (
    <figure
      dir="ltr"
      aria-label={fileName}
      className="m-0 overflow-hidden rounded-2xl border border-navy-soft-3 bg-navy-deep shadow-window"
    >
      <figcaption className="flex items-center gap-2 border-b border-navy-soft-2 px-[18px] py-3.5">
        <span aria-hidden="true" className="size-[11px] rounded-full bg-navy-edge" />
        <span aria-hidden="true" className="size-[11px] rounded-full bg-navy-edge" />
        <span aria-hidden="true" className="size-[11px] rounded-full bg-gold" />
        <span className="ms-3 font-mono text-xs text-mist-dim">{fileName}</span>
      </figcaption>
      <pre className="m-0 px-[26px] py-6 font-mono text-sm leading-[1.85] whitespace-pre-wrap text-mist">
        <code>
          <CodeLineList lines={lines} />
          <span aria-hidden="true" className="text-gold motion-safe:animate-blink">
            ▍
          </span>
        </code>
      </pre>
    </figure>
  );
}
