import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// `middleware.ts` was renamed to `proxy.ts` in Next.js 16. next-intl still ships
// its handler under `next-intl/middleware`; only the file convention changed.
export const proxy = createMiddleware(routing);

export const config = {
  /**
   * Skip Next internals, API routes and anything with a file extension.
   *
   * `icon` and `apple-icon` are listed explicitly: they are extensionless
   * metadata routes, so the "has a dot" rule does not catch them and the
   * locale handler would rewrite `/icon` to `/en/icon`, which 404s — silently
   * breaking the favicon. `robots.txt`, `sitemap.xml` and the localised
   * `opengraph-image` are already covered.
   */
  matcher: ["/((?!api|_next|_vercel|icon|apple-icon|.*\\..*).*)"],
};
