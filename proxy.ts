import { NextResponse, type NextRequest } from "next/server";

import { CLIENTS } from "./clients";

const BY_LOWER = new Map(CLIENTS.map((c) => [c.slug.toLowerCase(), c.slug]));

/**
 * Slugs keep the company's own capitalisation (/Transportes_DASA), but a
 * link typed in another case (/transportes_dasa, /transportes_k/2) should
 * still land on the page. Redirect only when the casing differs, so the real
 * URL never loops.
 */
export function proxy(request: NextRequest) {
  const [first, ...rest] = request.nextUrl.pathname.slice(1).split("/");
  const slug = BY_LOWER.get(first.toLowerCase());
  if (!slug || slug === first) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = ["", slug, ...rest].join("/");
  return NextResponse.redirect(url, 308);
}

export const config = {
  // A slug, optionally followed by a variant number; no file extensions.
  matcher: ["/:slug([^/.]+)", "/:slug([^/.]+)/:variant([0-9]+)"],
};
