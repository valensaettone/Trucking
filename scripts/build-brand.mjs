/**
 * Derives every brand asset of one client from its single source logo.
 *
 * Input:   assets/clients/<slug>/logo.(png|jpg|jpeg|webp|svg)
 * Output:  public/clients/<slug>/logo.png        full colour, header + footer
 *          public/clients/<slug>/logo-light.png  white silhouette, over the video
 *          public/clients/<slug>/icon.png        512px favicon
 *          public/clients/<slug>/apple-icon.png  180px home-screen icon
 *
 * Logos that are a self-contained badge (artwork on its own coloured
 * plate) should keep their colours over the video too: set
 * `logo.onDark: "original"` in the client file.
 *
 * It prints the logo's intrinsic size (goes into `logo` in the client file)
 * and the most saturated colours in the artwork (candidates for
 * `theme.accent`).
 *
 * Logos scraped from a company's site are often flat JPGs on white. Those
 * have no alpha, so a near-white background is keyed out first; otherwise
 * the white silhouette would be a solid white box.
 *
 * Usage:  npm run build:brand -- <slug>
 */

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

import sharp from "sharp";

const slug = process.argv[2];
if (!slug) {
  console.error("Usage: npm run build:brand -- <slug>");
  process.exit(1);
}

const SRC_DIR = path.join(process.cwd(), "assets", "clients", slug);
const OUT = path.join(process.cwd(), "public", "clients", slug);
const src = ["png", "jpg", "jpeg", "webp", "svg"]
  .map((ext) => path.join(SRC_DIR, `logo.${ext}`))
  .find((file) => existsSync(file));

if (!src) {
  console.error(`No logo found in ${path.relative(process.cwd(), SRC_DIR)} (logo.png|jpg|webp|svg).`);
  process.exit(1);
}

/** Icons sit on white: most wordmarks are dark and would vanish on dark. */
const ICON_BG = { r: 255, g: 255, b: 255, alpha: 1 };
/** ...except a white logo, which sits on ink instead. */
const ICON_INK = { r: 7, g: 12, b: 19, alpha: 1 };

mkdirSync(OUT, { recursive: true });

/** Raw RGBA of the artwork, rasterised at a useful size for SVGs. */
async function rgba(input) {
  return sharp(input, { density: 300 })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
}

/**
 * When the image is fully opaque, turns near-white pixels transparent, with
 * a soft ramp so anti-aliased edges do not keep a white fringe.
 */
async function keyOutWhite(input) {
  const { data, info } = await rgba(input);
  let opaque = true;
  for (let i = 3; i < data.length; i += 4) {
    if (data[i] < 250) {
      opaque = false;
      break;
    }
  }
  if (!opaque) return sharp(input, { density: 300 }).png().toBuffer();

  console.log("source has no transparency: keying out the white background");
  for (let i = 0; i < data.length; i += 4) {
    const min = Math.min(data[i], data[i + 1], data[i + 2]);
    // 255..235 -> fully transparent .. fully opaque.
    const a = min >= 245 ? 0 : min <= 215 ? 1 : (245 - min) / 30;
    data[i + 3] = Math.round(a * 255);
  }
  return sharp(data, { raw: info }).png().toBuffer();
}

/**
 * Flattens artwork to a single colour, keeping the alpha channel as the
 * shape. Alpha below `floor` is discarded so drop shadows do not survive as
 * a haze, while the edge ramp above it keeps anti-aliasing.
 */
async function monochrome(input, { r, g, b }, floor = 0.5) {
  const { data, info } = await rgba(input);
  const out = Buffer.alloc(data.length);
  for (let i = 0; i < data.length; i += 4) {
    const a = data[i + 3] / 255;
    const lifted = a <= floor ? 0 : (a - floor) / (1 - floor);
    out[i] = r;
    out[i + 1] = g;
    out[i + 2] = b;
    out[i + 3] = Math.round(Math.min(1, lifted) * 255);
  }
  return sharp(out, { raw: info }).png().toBuffer();
}

/** Centres artwork on a square of `size`, leaving `pad` fraction of margin. */
async function square(input, size, background, pad = 0.06) {
  const inner = Math.round(size * (1 - pad * 2));
  const art = await sharp(input)
    .resize({ width: inner, height: inner, fit: "inside" })
    .toBuffer();

  return sharp({ create: { width: size, height: size, channels: 4, background } })
    .composite([{ input: art, gravity: "center" }])
    // Icons are served raw, and logos are a handful of hues: a palette PNG
    // cuts the weight sharply.
    .png({ palette: true, quality: 90, compressionLevel: 9 })
    .toBuffer();
}

/**
 * Most common saturated colours, bucketed so gradients collapse into one
 * swatch. Greys, black and white are skipped: they are never the accent.
 */
async function swatches(input, take = 4) {
  const { data } = await sharp(input).resize({ width: 300 }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const buckets = new Map();
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 200) continue;
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    if (max - min < 50 || max < 40) continue;
    const key = ((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4);
    const cur = buckets.get(key) ?? { n: 0, r: 0, g: 0, b: 0 };
    cur.n++;
    cur.r += r;
    cur.g += g;
    cur.b += b;
    buckets.set(key, cur);
  }
  const total = [...buckets.values()].reduce((s, v) => s + v.n, 0) || 1;
  return [...buckets.values()]
    .sort((a, b) => b.n - a.n)
    .slice(0, take)
    .map((v) => {
      const hex = [v.r, v.g, v.b]
        .map((c) => Math.round(c / v.n).toString(16).padStart(2, "0"))
        .join("");
      return `#${hex} (${Math.round((v.n / total) * 100)}%)`;
    });
}

const write = (file, buf) => {
  writeFileSync(file, buf);
  console.log(
    `${path.relative(process.cwd(), file).padEnd(44)} ${(buf.length / 1024).toFixed(1).padStart(7)} KB`,
  );
};

// Full-colour lockup, trimmed of transparent padding. Kept at full
// resolution for the icons; the web copy is capped, since the header shows
// it ~53px tall and the footer ~38px.
const keyed = await keyOutWhite(src);
const lockup = await sharp(keyed).trim({ threshold: 10 }).png().toBuffer();
const web = await sharp(lockup).resize({ width: 700, withoutEnlargement: true }).png().toBuffer();
const meta = await sharp(web).metadata();

// A white logo (made for a dark site) would vanish on the solid white
// header, so it gets an ink version there instead.
const { data: px } = await sharp(web).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
let lum = 0;
let n = 0;
for (let i = 0; i < px.length; i += 4) {
  if (px[i + 3] < 128) continue;
  lum += (0.2126 * px[i] + 0.7152 * px[i + 1] + 0.0722 * px[i + 2]) / 255;
  n++;
}
const isLight = n > 0 && lum / n > 0.85;
if (isLight) console.log("light logo: writing an ink version for the white header");

write(
  path.join(OUT, "logo.png"),
  isLight ? await monochrome(web, { r: 11, g: 17, b: 25 }) : web,
);
write(path.join(OUT, "logo-light.png"), await monochrome(web, { r: 255, g: 255, b: 255 }));
write(path.join(OUT, "icon.png"), await square(lockup, 512, isLight ? ICON_INK : ICON_BG));
write(path.join(OUT, "apple-icon.png"), await square(lockup, 180, isLight ? ICON_INK : ICON_BG));

console.log(`\nlogo: { width: ${meta.width}, height: ${meta.height} }`);
console.log(`accent candidates: ${(await swatches(lockup)).join(", ") || "none (monochrome logo)"}`);
