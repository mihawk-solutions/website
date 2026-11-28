import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  images: {
    // 100 is used for the brand logos so they are re-encoded at the highest fidelity.
    qualities: [75, 100],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

// next-intl: points the plugin at the request config (locale from the [locale] root param + messages).
const withNextIntl = createNextIntlPlugin("./services/i18n/request.ts");

export default withNextIntl(nextConfig);
