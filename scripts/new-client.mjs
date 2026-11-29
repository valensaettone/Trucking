/**
 * Scaffolds a new prospect page:
 *   - picks the slug: the company name with spaces as "_"
 *     ("Transportes DASA S.A. de C.V." -> `Transportes_DASA`)
 *   - writes `clients/<slug>.ts` with every field marked TODO
 *   - registers it in `clients/index.ts`
 *   - creates `assets/clients/<slug>/` for the source logo
 *
 * `npm run check:clients` (run before every build) fails while any TODO is
 * left, so a half-written client can never reach production.
 *
 * Usage:  npm run new-client -- "<Company name>" [--locale es|en] [--map] [--join]
 *
 *   --map    hero is a map of the company's routes (transport, travel,
 *            delivery, branches); without it, the "words" hero (any business)
 *   --join   adds the second door: drivers, staff, partners… (lib/client.ts)
 */

import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const flag = (name) => {
  const i = args.indexOf(name);
  return i === -1 ? undefined : args.splice(i, 2)[1];
};
const locale = flag("--locale") ?? "es";
const withMap = args.includes("--map");
const withJoin = args.includes("--join");
const name = args.filter((a) => !a.startsWith("--")).join(" ").trim();

if (!name || !["es", "en"].includes(locale)) {
  console.error('Usage: npm run new-client -- "<Company name>" [--locale es|en] [--map] [--join]');
  process.exit(1);
}

// "Steel & Trucks, S. A. de C. V" -> "Steel & Trucks" for menus and running copy.
const short = name
  .replace(/[,\s]+(s\.?\s?a\.?(\s?de\s?c\.?\s?v\.?)?|s\.?\s?de\s?r\.?\s?l\.?(\s?de\s?c\.?\s?v\.?)?|llc|inc|ltd|corp)\.?\s*$/i, "")
  .trim();

// The URL is the company's own name, as they write it, with spaces as "_".
// Accents and symbols that do not belong in a URL are dropped ("&", "·"…).
const slug = short
  .normalize("NFD")
  .replace(/[̀-ͯ]/g, "")
  .replace(/[^A-Za-z0-9 ]+/g, " ")
  .trim()
  .replace(/\s+/g, "_");

const root = process.cwd();
const file = path.join(root, "clients", `${slug}.ts`);
// Case-insensitive: /transportes_k redirects to /Transportes_K, so two
// clients may not differ only in case (and Windows would not allow it).
const taken = readdirSync(path.join(root, "clients")).find(
  (f) => f.toLowerCase() === `${slug}.ts`.toLowerCase(),
);
if (!slug || taken) {
  console.error(taken ? `clients/${taken} already exists` : `No usable characters in "${name}"`);
  process.exit(1);
}

const T = "TODO";
const lang = locale === "es" ? "es-MX" : "en-US";

const join = withJoin
  ? `  join: {
    nav: "${T}",
    cta: "${T}",
    eyebrow: "${T}",
    title: "${T}",
    lede: "${T}",
    perks: [
      { term: "${T}", detail: "${T}" },
      { term: "${T}", detail: "${T}" },
      { term: "${T}", detail: "${T}" },
      { term: "${T}", detail: "${T}" },
    ],
    requirements: ["${T}"],
    form: { title: "${T}", field: "${T}", submit: "${T}" },
  },
`
  : `  // No second door: the page only talks to customers.
`;

const media = withMap
  ? `    // The company's own routes, from their site / Maps / replies (lib/client.ts).
    media: {
      kind: "map",
      places: {
        base: { label: "${T}", lon: 0, lat: 0, base: true },
        dest: { label: "${T}", lon: 0, lat: 0 },
      },
      routes: [["base", "dest"]],
    },`
  : `    // 4–8 short terms from their own world: services, places, what they make.
    media: { kind: "words", words: ["${T}", "${T}", "${T}", "${T}"] },`;

const service = `      { title: "${T}", body: "${T}", tags: ["${T}"] },\n`;

writeFileSync(
  file,
  `import type { Client } from "../lib/client";

const client: Client = {
  slug: "${slug}",
  locale: "${locale}",
  lang: "${lang}",
  name: ${JSON.stringify(short)},
  legalName: ${JSON.stringify(name)},
  website: "${T}",

  // From \`npm run build:brand -- ${slug}\`.
  logo: { width: 0, height: 0 },
  // type: pick the personality from the business (lib/theme.ts TYPE).
  theme: { accent: "#${T}", type: "geist" },

  seo: { title: "${T}", description: "${T}" },

  hero: {
${media}
    label: ${JSON.stringify(short)},
    eyebrow: "${T}",
    title: "${T}",
    lede: "${T}",
    panels: [
      {
        label: "${T}",
        title: "${T}",
        points: [
          { term: "${T}", detail: "${T}" },
          { term: "${T}", detail: "${T}" },
        ],
      },
      {
        label: "${T}",
        title: "${T}",
        points: [
          { term: "${T}", detail: "${T}" },
          { term: "${T}", detail: "${T}" },
        ],
      },
    ],
    closing: { label: "${T}", title: "${T}", lede: "${T}" },
  },

  services: {
    eyebrow: "${T}",
    titleMark: "${T}",
    titleRest: "${T}",
    lede: "${T}",
    items: [
${service.repeat(6)}    ],
    feature: { title: "${T}", body: "${T}", tags: ["${T}"] },
  },

${join}
  why: {
    title: "${T}",
    lede: "${T}",
    pillars: [
      { title: "${T}", body: "${T}" },
      { title: "${T}", body: "${T}" },
      { title: "${T}", body: "${T}" },
      { title: "${T}", body: "${T}" },
    ],
  },

  contact: {
    title: "${T}",
    lede: "${T}",
    details: [
      { label: "${T}", value: "${T}" },
      { label: "${T}", value: "${T}" },
      { label: "${T}", value: "${T}" },
    ],
  },

  footerLocation: "${T}",
};

export default client;
`,
);

// Register: one import line and one entry in the CLIENTS array.
const indexFile = path.join(root, "clients", "index.ts");
// "REF_Logistics" -> refLogistics
const [head, ...tail] = slug.split("_");
const ident = (head.toLowerCase() + tail.map((w) => w[0].toUpperCase() + w.slice(1)).join("")).replace(/^[0-9]/, "_$&");
let index = readFileSync(indexFile, "utf8");
const imports = [...index.matchAll(/^import \w+ from "\.\/[^"]+";$/gm)];
if (imports.length) {
  const last = imports[imports.length - 1];
  const at = last.index + last[0].length;
  index = `${index.slice(0, at)}\nimport ${ident} from "./${slug}";${index.slice(at)}`;
} else {
  // First client: start the block of imports after the type import.
  index = index.replace(/^(import type .*;\n)/m, `$1\nimport ${ident} from "./${slug}";\n`);
}
index = index.replace(/export const CLIENTS: Client\[\] = \[([^\]]*)\];/, (_, list) => {
  const items = list.split(",").map((s) => s.trim()).filter(Boolean);
  return `export const CLIENTS: Client[] = [${[...items, ident].join(", ")}];`;
});
writeFileSync(indexFile, index);

mkdirSync(path.join(root, "assets", "clients", slug), { recursive: true });

console.log(`slug:   ${slug}`);
console.log(`file:   clients/${slug}.ts`);
console.log(`logo:   put the source logo at assets/clients/${slug}/logo.(png|jpg|webp|svg)`);
console.log(`url:    /${slug}`);
