import createMiddleware from "next-intl/middleware";
import { routing } from "./services/i18n/routing";

/** Next.js 16 "proxy" (formerly middleware): redirects `/` and unprefixed paths to the right locale. */
export default createMiddleware(routing);

export const config = {
  // Everything except api, trpc, _next, _vercel and files with a dot (favicon.ico, /brand/*.png ...)
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
