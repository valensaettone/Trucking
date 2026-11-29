import { NextResponse, type NextRequest } from "next/server";

import { CLIENTS } from "./clients";

const BY_LOWER = new Map(CLIENTS.map((c) => [c.slug.toLowerCase(), c.slug]));

/**
 * Slugs keep the company's own capitalisation (/Transportes_DASA), but a
 * link typed in another case (/transportes_dasa) should still land on the
 * page. Redirect only when the casing differs, so the real URL never loops.
 */
export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname.slice(1);
  const slug = BY_LOWER.get(path.toLowerCase());
  if (!slug || slug === path) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${slug}`;
  return NextResponse.redirect(url, 308);
}

export const config = {
  // One path segment, no file extension: only candidate slugs.
  matcher: "/:slug([^/.]+)",
};
