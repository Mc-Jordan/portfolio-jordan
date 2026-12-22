import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

/**
 * Static export: `next build` writes plain HTML to `out/`, which nginx serves
 * from a small unprivileged image. No Node process runs in production. The
 * redirect from `/` to a language and the security headers live in nginx.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  poweredByHeader: false,
  images: { unoptimized: true },
  // The whole stylesheet is about 7 kB gzipped: shipping it inside the HTML
  // saves a round trip before first paint, which matters on mobile networks.
  experimental: { inlineCss: true },
};

export default withNextIntl(nextConfig);
