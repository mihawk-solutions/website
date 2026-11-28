import type { AnchorHTMLAttributes, ReactNode } from "react";

export interface IntlProviderProps {
  children: ReactNode;
}

export interface MockImageProps {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
}

export interface MockLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: ReactNode;
}

/** The minimal `fetch` response the contact form reads. */
export interface StubbedFetchResponse {
  ok: boolean;
  status: number;
  json: () => Promise<object>;
}
