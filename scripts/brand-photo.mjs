/**
 * Prints a company's logo onto a flat surface in a photo: the side of a
 * trailer, a warehouse wall, a container. Used for the variant pages so the
 * prospect sees their own name on the truck or the building.
 *
 *   node scripts/brand-photo.mjs <photo> <logo> <out> --x 806 --y 502 --w 80
 *        [--shear -0.288] [--patch "772,503 916,462 917,497 774,540"]
 *        [--patch-color "#e8e9e5"] [--blend multiply] [--opacity 0.9]
 *
 * --x, --y   top-left of the logo, in photo pixels
 * --w        logo width in photo pixels (height keeps the logo's ratio)
 * --shear    vertical shear of the surface: how many px its top edge drops
 *            per px to the right (a trailer side seen at an angle). 0 = flat.
 * --patch    polygon painted first in --patch-color, to hide lettering that
 *            is already on the surface (another company's name)
 * --blend    "multiply" makes the logo read as paint on a light wall;
 *            "over" (default) keeps it as a solid decal
 *
 * Check the result on a zoomed crop; if the angle does not match the
 * surface, do not use the photo with the logo.
 */

import { readFileSync } from "node:fs";
import sharp from "sharp";

const [photo, logo, out, ...rest] = process.argv.slice(2);
if (!photo || !logo || !out) {
  console.error('Usage: node scripts/brand-photo.mjs <photo> <logo> <out> --x N --y N --w N [--shear N] [--patch "x,y …"]');
  process.exit(1);
}

const opt = {};
for (let i = 0; i < rest.length; i += 2) opt[rest[i].replace(/^--/, "")] = rest[i + 1];

const x = Number(opt.x);
const y = Number(opt.y);
const w = Number(opt.w);
const shear = Number(opt.shear ?? 0);
const blend = opt.blend ?? "over";
const opacity = Number(opt.opacity ?? 1);

const meta = await sharp(photo).metadata();
const logoMeta = await sharp(logo).metadata();
const h = Math.round((w * logoMeta.height) / logoMeta.width);
const logoData = readFileSync(logo).toString("base64");
const mime = logoMeta.format === "png" ? "image/png" : `image/${logoMeta.format}`;

const patch = opt.patch
  ? `<polygon points="${opt.patch}" fill="${opt["patch-color"] ?? "#ffffff"}"/>`
  : "";

const layers = [];
if (patch) {
  layers.push({
    input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${meta.width}" height="${meta.height}">${patch}</svg>`),
  });
}
layers.push({
  input: Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${meta.width}" height="${meta.height}">
      <g transform="matrix(1,${shear},0,1,${x},${y})" opacity="${opacity}">
        <image width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet" xlink:href="data:${mime};base64,${logoData}"/>
      </g>
    </svg>`,
  ),
  blend,
});

await sharp(photo).composite(layers).webp({ quality: 80 }).toFile(out);
console.log(`${out}: logo ${w}×${h} at ${x},${y}${shear ? `, shear ${shear}` : ""}`);
