import type { Client, HeroMap } from "@/lib/client";

/**
 * Everything the three shared variant designs (Panorama, Cotizador,
 * Recorrido) need about one company. Each company writes one `spec.ts` from
 * its verified client data; the designs never invent facts, they only lay
 * out what is here. Transportes K has hand-built variants instead.
 */

/** Colours of one design, as CSS colours. */
export type Palette = {
  bg: string;
  /** Cards, plates, alternate sections. */
  surface: string;
  ink: string;
  muted: string;
  line: string;
  /** Brand colour for buttons and fills. */
  accent: string;
  /** Text on an accent fill. */
  onAccent: string;
  /** The accent when used as text or a thin line on `bg` (readable). */
  accentText: string;
};

export type Detail = { label: string; value: string; href?: string };

export type Centerpiece =
  | { kind: "map"; map: HeroMap; caption: string }
  | { kind: "image"; src: string; width: number; height: number; alt: string; caption: string }
  | { kind: "index"; items: string[]; caption: string };

export type QuoteField = {
  id: string;
  label: string;
  /** chips: pick one of a few; select: longer list; text: free. */
  kind: "chips" | "select" | "text";
  options?: string[];
  placeholder?: string;
  /** Starting value (defaults to the first option, or empty for text). */
  initial?: string;
};

export type Lane = { from: string; to: string; detail: string };

export type Stop = {
  /** Short marker beside the road: "Origen", "Aduana", "km 0"… */
  marker: string;
  place: string;
  title: string;
  body: string;
  tags?: string[];
};

export type Spec = {
  slug: string;
  /** Short name as the company writes it. */
  name: string;
  legalName: string;
  lang: string;
  logo: { width: number; height: number };
  /** Which logo file reads on dark backgrounds. */
  logoOnDark: "light" | "original";

  font: {
    /** CSS font-family for headings. */
    display: string;
    body: string;
    /** font-stretch for headings when the face has a width axis. */
    stretch?: string;
    weight?: number;
    tracking?: string;
  };

  palettes: { panorama: Palette; cotizador: Palette; recorrido: Palette };

  /** Main call to action ("Cotizar flete"). */
  cta: string;
  /** Primary contact as a link ("Llamar al 81 …", tel:/wa.me). */
  call: Detail;

  hero: {
    place: string;
    title: string;
    lede: string;
    /** Three short verified facts. */
    facts: { term: string; detail: string }[];
  };
  centerpiece: Centerpiece;

  services: { title: string; body: string; tags: string[] }[];
  feature: { title: string; body: string; tags: string[] };

  why: { title: string; lede: string; pillars: { title: string; body: string }[] };

  quote: {
    title: string;
    fields: QuoteField[];
    /**
     * One-line summary with `{fieldId}` placeholders, e.g.
     * "{origen} a {destino}, {equipo}". Empty fields fall back to "—".
     */
    summary: string;
  };
  /** Lanes to quote from a list; without them the list quotes services. */
  lanes?: Lane[];

  journey: { title: string; lede: string; stops: Stop[] };

  join?: NonNullable<Client["join"]>;

  contact: { title: string; lede: string; details: Detail[] };
  footerLocation: string;
};
