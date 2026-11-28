import { vi } from "vitest";
import type { MockImageProps, MockLinkProps } from "./types";

/** Stand-in for `next/image` (jsdom has no image optimizer). Use via `vi.mock("next/image", ...)`. */
export function MockImage({ src, alt, className, width, height }: MockImageProps) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} className={className} width={width} height={height} />;
}

/** Stand-in for `next/link` (no App Router context in tests). */
export function MockLink({ href, children, ...rest }: MockLinkProps) {
  return (
    <a href={href} {...rest}>
      {children}
    </a>
  );
}

/** jsdom does not implement `window.matchMedia`; the mobile menu hook listens to it while open. */
export function installMatchMedia(matches = false) {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    configurable: true,
    value: vi.fn().mockReturnValue({
      matches,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }),
  });
}
