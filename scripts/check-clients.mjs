/**
 * Guards the build: every registered client must be complete.
 *
 *  - no "TODO" left from `new-client`
 *  - its logo files exist in public/clients/<slug>/
 *  - the slug in the file matches the file name
 *  - its hero clip exists in public/video/<hero.video>/
 *
 * Runs as `prebuild`, so a half-written client fails the deploy instead of
 * publishing placeholder text.
 */

import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const dir = path.join(root, "clients");
const index = readFileSync(path.join(dir, "index.ts"), "utf8");
const problems = [];

for (const file of readdirSync(dir).filter((f) => f.endsWith(".ts") && f !== "index.ts")) {
  const slug = file.replace(/\.ts$/, "");
  const src = readFileSync(path.join(dir, file), "utf8");

  if (!index.includes(`"./${slug}"`)) problems.push(`${file}: not registered in clients/index.ts`);
  if (!src.includes(`slug: "${slug}"`)) problems.push(`${file}: slug field does not match the file name`);

  const todos = src.split("\n").filter((l) => l.includes("TODO")).length;
  if (todos) problems.push(`${file}: ${todos} line(s) still TODO`);

  if (/logo: \{ width: 0, height: 0 \}/.test(src)) problems.push(`${file}: logo size not set`);

  const video = /video: "([^"]+)"/.exec(src)?.[1];
  for (const clip of ["hero-scrub.mp4", "hero-scrub-sm.mp4", "hero-poster.jpg"]) {
    if (!video || !existsSync(path.join(root, "public", "video", video, clip)))
      problems.push(`${file}: missing public/video/${video}/${clip} (npm run encode:hero -- ${video} <source>)`);
  }

  for (const asset of ["logo.png", "logo-light.png", "icon.png", "apple-icon.png"]) {
    if (!existsSync(path.join(root, "public", "clients", slug, asset)))
      problems.push(`${file}: missing public/clients/${slug}/${asset} (run npm run build:brand -- ${slug})`);
  }
}

if (problems.length) {
  console.error("Incomplete clients:\n  " + problems.join("\n  "));
  process.exit(1);
}
console.log("clients ok");
