#!/usr/bin/env node
/**
 * Inject RealScoutOfficeWidget below hero + CalendlyTrio + NapStrip on marketing pages.
 * Skips homepage (custom), glossary, api, security-policy.
 */
import fs from "fs";
import path from "path";

const ROOT = path.resolve("app");
const SKIP = new Set([
  "page.tsx", // root handled separately — only skip when path is exactly app/page.tsx
]);

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (["api", "glossary"].includes(entry.name)) continue;
      walk(full, out);
    } else if (entry.name === "page.tsx") {
      out.push(full);
    }
  }
  return out;
}

function ensureImport(src, importLine) {
  if (src.includes(importLine)) return src;
  // Insert after last import
  const lines = src.split("\n");
  let lastImport = 0;
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].startsWith("import ")) lastImport = i;
  }
  lines.splice(lastImport + 1, 0, importLine);
  return lines.join("\n");
}

function transform(file, src) {
  const rel = path.relative(ROOT, file);
  if (rel === "page.tsx") return null; // homepage already rewritten
  if (rel.startsWith("security-policy")) return null;
  if (rel.startsWith("glossary")) return null;

  let next = src;
  let changed = false;

  if (!next.includes("RealScoutOfficeWidget")) {
    next = ensureImport(
      next,
      'import RealScoutOfficeWidget from "@/components/realscout/RealScoutOfficeWidget";'
    );
    changed = true;
  }
  if (!next.includes("CalendlyTrio")) {
    next = ensureImport(next, 'import CalendlyTrio from "@/components/calendly/CalendlyTrio";');
    changed = true;
  }
  if (!next.includes("NapStrip")) {
    next = ensureImport(next, 'import NapStrip from "@/components/sections/NapStrip";');
    changed = true;
  }

  // Inject office widget after first hero h1 block if missing usage
  if (!next.includes("<RealScoutOfficeWidget")) {
    // Prefer after first closing of hero-ish section following <h1
    const h1Match = next.match(/<h1[\s\S]*?<\/h1>/);
    if (h1Match) {
      const afterH1 = next.indexOf(h1Match[0]) + h1Match[0].length;
      // Find next major section or closing of hero wrapper — insert before next <section or after hero div
      const slice = next.slice(afterH1);
      const sectionIdx = slice.search(/\n\s*<(section|div className="[^"]*(?:mb-16|grid))/);
      if (sectionIdx >= 0) {
        const insertAt = afterH1 + sectionIdx;
        // Walk back to find a good spot: after the hero container closes
        // Simpler: insert right before first <section after h1
        const beforeSection = next.slice(insertAt).match(/^\n\s*<section/);
        if (beforeSection) {
          const widget = `\n\n          <RealScoutOfficeWidget />\n`;
          next = next.slice(0, insertAt) + widget + next.slice(insertAt);
          changed = true;
        } else {
          // Insert after the parent div that contains h1 — look for </div> after trust badges
          const closeHero = next.indexOf("</div>", afterH1);
          const closeHero2 = next.indexOf("</div>", closeHero + 6);
          if (closeHero2 > 0) {
            const widget = `\n\n          <RealScoutOfficeWidget />\n`;
            next = next.slice(0, closeHero2 + 6) + widget + next.slice(closeHero2 + 6);
            changed = true;
          }
        }
      }
    }
  }

  // Replace trailing RealScoutListings with CalendlyTrio + NapStrip, or add before Footer
  if (next.includes("<RealScoutListings")) {
    next = next.replace(
      /<RealScoutListings\s*\/>/,
      `<CalendlyTrio primary="buyerConsultation" />\n      <NapStrip />`
    );
    changed = true;
  } else if (!next.includes("<CalendlyTrio") && next.includes("<Footer")) {
    next = next.replace(
      /<Footer\s*\/>/,
      `<CalendlyTrio primary="buyerConsultation" />\n      <NapStrip />\n      <Footer />`
    );
    changed = true;
  } else if (next.includes("<CalendlyTrio") && !next.includes("<NapStrip")) {
    next = next.replace(
      /<CalendlyTrio([^>]*)\/>/,
      `<CalendlyTrio$1/>\n      <NapStrip />`
    );
    changed = true;
  }

  // Fix broken CalendlyWidget url="showing"
  if (next.includes('url="showing"')) {
    next = next.replace(
      'url="showing"',
      'url="https://calendly.com/drjanduffy/showing"'
    );
    changed = true;
  }

  return changed ? next : null;
}

const files = walk(ROOT);
let updated = 0;
for (const file of files) {
  const src = fs.readFileSync(file, "utf8");
  const out = transform(file, src);
  if (out) {
    fs.writeFileSync(file, out);
    updated++;
    console.log("updated", path.relative(process.cwd(), file));
  }
}
console.log(`Done. Updated ${updated}/${files.length} pages.`);
