import type { Metadata } from "next";
import { fontVariables } from "@/lib/fonts";

import "./globals.css";

/**
 * Shared shell for every client page. Titles, icons, `lang` and colours are
 * per client (see `app/[slug]/page.tsx`); `/` itself redirects to Visual
 * Magnet from `next.config.ts`.
 */
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
