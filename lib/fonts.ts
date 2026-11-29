import {
  Archivo,
  Barlow_Condensed,
  Bricolage_Grotesque,
  Cormorant_Garamond,
  Fraunces,
  Geist,
  Geist_Mono,
  IBM_Plex_Sans,
  Manrope,
  Schibsted_Grotesk,
} from "next/font/google";

/**
 * Every typeface a client can pick (`theme.type`, see `lib/theme.ts`). All of
 * them are declared on <html>, but a browser only downloads the files a page
 * actually uses, and only the default pair is preloaded.
 */
const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  preload: false,
});
const barlow = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  preload: false,
});
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["wdth", "opsz"],
  preload: false,
});
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  preload: false,
});
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz"],
  preload: false,
});

// Faces used by the shared variant designs (see `variants/<slug>/spec.ts`).
const plex = IBM_Plex_Sans({
  variable: "--font-plex",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  preload: false,
});
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], preload: false });
const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
  preload: false,
});

export const fontVariables = [geist, geistMono, archivo, barlow, bricolage, cormorant, fraunces, plex, manrope, schibsted]
  .map((f) => f.variable)
  .join(" ");
