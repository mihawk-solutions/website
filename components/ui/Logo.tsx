import Image from "next/image";
import { LOGOS } from "@/config/brand";
import type { LogoProps } from "./types";

/**
 * The brand logo, used exactly as provided. Never recolor, filter or invert it:
 * on dark sections place it on a light ivory panel instead.
 */
export function Logo({ variant, sizes, className, decorative = false }: LogoProps) {
  const logo = LOGOS[variant];

  return (
    <Image
      src={logo.src}
      width={logo.width}
      height={logo.height}
      alt={decorative ? "" : logo.alt}
      sizes={sizes}
      quality={100}
      className={className}
    />
  );
}
