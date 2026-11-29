import { NextResponse, type NextRequest } from "next/server";

import { CLIENTS } from "./clients";
import { hasVariants } from "./variants/list";

const BY_LOWER = new Map(CLIENTS.map((c) => [c.slug.toLowerCase(), c.slug]));

/**
 * Two redirects on a client's URLs:
 *  - Slugs keep the company's own capitalisation (/Transportes_DASA), but a
 *    link typed in another case (/transportes_dasa, /transportes_k/2) should
 *    still land on the page. Only when the casing differs, so the real URL
 *    never loops.
 *  - A client with design variants has nothing at its root: /Transportes_K
 *    goes to its first variant, /Transportes_K/1. Temporary, so the root
 *    can change later.
 */
export function proxy(request: NextRequest) {
  const [first, ...rest] = request.nextUrl.pathname.slice(1).split("/");
  const slug = BY_LOWER.get(first.toLowerCase());
  if (!slug) return NextResponse.next();

  const toFirst = rest.length === 0 && hasVariants(slug);
  if (slug === first && !toFirst) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = ["", slug, ...(toFirst ? ["1"] : rest)].join("/");
  return NextResponse.redirect(url, toFirst ? 307 : 308);
}

export const config = {
  // A slug, optionally followed by a variant number; no file extensions.
  matcher: ["/:slug([^/.]+)", "/:slug([^/.]+)/:variant([0-9]+)"],
};
