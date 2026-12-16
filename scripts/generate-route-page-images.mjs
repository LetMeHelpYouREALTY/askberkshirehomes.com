#!/usr/bin/env node
/**
 * Builds unique per-route JPEGs under public/Image/pages/<slug>/{hero,section-1..3}.jpg
 * Run: node scripts/generate-route-page-images.mjs
 * Replace outputs anytime with AI photos (same paths).
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const sources = [
  path.join(root, "public/Image/hero_bg_1.jpg"),
  path.join(root, "public/Image/hero_bg_2.jpg"),
  path.join(root, "public/Image/hero_bg_3.jpg"),
  path.join(root, "public/Image/house.jpeg"),
  path.join(root, "public/Image/services.webp"),
  path.join(root, "public/Image/mission.webp"),
];

const routes = fs
  .readFileSync(path.join(__dirname, "route-manifest.txt"), "utf8")
  .split("\n")
  .map((l) => l.trim())
  .filter(Boolean);

const slots = ["hero", "section-1", "section-2", "section-3"];

function hash(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

function pathnameToSlug(pathname) {
  if (pathname === "/" || pathname === "") return "home";
  return pathname
    .replace(/^\//, "")
    .replace(/\//g, "-")
    .replace(/[^a-zA-Z0-9-]/g, "-")
    .replace(/-+/g, "-");
}

async function renderOne(route, slot, outPath) {
  const key = `${route}:${slot}`;
  const h = hash(key);
  const source = sources[h % sources.length];
  const meta = await sharp(source).metadata();
  const w = meta.width ?? 1920;
  const hgt = meta.height ?? 1080;
  const cropW = Math.floor(w * 0.72);
  const cropH = Math.floor(hgt * 0.72);
  const left = Math.max(
    0,
    Math.min(
      w - cropW - 2,
      (h % 97) + Math.floor((w - cropW) * ((h % 50) / 50)),
    ),
  );
  const top = Math.max(
    0,
    Math.min(
      hgt - cropH - 2,
      (h % 89) + Math.floor((hgt - cropH) * (((h >> 8) % 50) / 50)),
    ),
  );

  const hue = (h % 40) - 20;
  const sat = 1 + ((h % 20) - 10) / 100;
  const light = 1 + ((h % 15) - 7) / 100;

  await sharp(source)
    .extract({
      left,
      top,
      width: cropW,
      height: cropH,
    })
    .rotate(((h % 3) - 1) * 0.4)
    .modulate({ hue, saturation: sat, brightness: light })
    .resize(slot === "hero" ? 1920 : 1200, slot === "hero" ? 1080 : 900, {
      fit: "cover",
    })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(outPath);
}

let count = 0;
for (const route of routes) {
  const slug = pathnameToSlug(route);
  const dir = path.join(root, "public/Image/pages", slug);
  fs.mkdirSync(dir, { recursive: true });
  for (const slot of slots) {
    const out = path.join(dir, `${slot}.jpg`);
    await renderOne(route, slot, out);
    count++;
  }
}

console.log(
  `Wrote ${count} images for ${routes.length} routes under public/Image/pages/`,
);
