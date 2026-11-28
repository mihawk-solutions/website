import { Logo } from "@/components/ui/Logo";

/** Vertical logo on an ivory circle with a gold ring — the logo always sits on a light panel. */
export function LogoBadge() {
  return (
    <div className="flex aspect-square w-80 max-w-full items-center justify-center rounded-full border-[6px] border-gold bg-ivory">
      <Logo variant="vertical" decorative sizes="220px" className="h-auto w-2/3" />
    </div>
  );
}
