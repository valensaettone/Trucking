/**
 * Derives the whole accent scale from one brand colour.
 *
 * The stylesheets only ever read the CSS variables below, so a client is
 * re-skinned by putting them on the page wrapper. Any value can still be
 * pinned by hand in the client file (`theme.overrides`) when the derived one
 * is off, which is how Reliance keeps its hand-tuned gold.
 */

export type Theme = {
  /** Brand colour, `#rrggbb`. Usually sampled from the client's logo. */
  accent: string;
  overrides?: Partial<Record<ThemeVar, string>>;
};

type ThemeVar =
  | "--accent"
  | "--accent-hot"
  | "--accent-deep"
  | "--accent-ink"
  | "--accent-on-dark"
  | "--accent-glow"
  | "--accent-wash"
  | "--accent-tint";

type Rgb = [number, number, number];

const INK: Rgb = [7, 12, 19]; // --ink
const WHITE: Rgb = [255, 255, 255];

function parse(hex: string): Rgb {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) throw new Error(`Invalid brand colour "${hex}" (expected #rrggbb)`);
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

const toHex = (c: Rgb) =>
  "#" + c.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");

const mix = (a: Rgb, b: Rgb, t: number): Rgb => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

/** WCAG relative luminance. */
function luminance([r, g, b]: Rgb) {
  const lin = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

function contrast(a: Rgb, b: Rgb) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** Moves `from` toward `to` in small steps until it reaches `ratio` against `bg`. */
function reach(from: Rgb, to: Rgb, bg: Rgb, ratio: number): Rgb {
  for (let t = 0; t <= 1; t += 0.02) {
    const c = mix(from, to, t);
    if (contrast(c, bg) >= ratio) return c;
  }
  return to;
}

const rgba = ([r, g, b]: Rgb, a: number) =>
  `rgba(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)}, ${a})`;

export function themeVars(theme: Theme): Record<string, string> {
  const base = parse(theme.accent);
  // Text on an accent-filled button: whichever of ink / white reads better.
  const ink = contrast(base, INK) >= contrast(base, WHITE) ? "#0b1119" : "#ffffff";

  const vars: Record<ThemeVar, string> = {
    "--accent": toHex(base),
    "--accent-hot": toHex(
      luminance(base) > 0.4 ? mix(base, WHITE, 0.2) : mix(base, WHITE, 0.12),
    ),
    // Small text on white needs 4.5:1.
    "--accent-deep": toHex(reach(base, INK, WHITE, 4.8)),
    "--accent-ink": ink,
    // Rules, eyebrows and numerals over the dark sections need 4.5:1 too.
    "--accent-on-dark": toHex(reach(base, WHITE, INK, 4.8)),
    "--accent-glow": rgba(base, 0.55),
    "--accent-wash": rgba(base, 0.2),
    "--accent-tint": rgba(base, 0.22),
  };

  return { ...vars, ...theme.overrides };
}
