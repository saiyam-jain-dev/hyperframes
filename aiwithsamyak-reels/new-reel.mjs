import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const slug = process.argv[2];
if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
  console.error("Usage: node new-reel.mjs <kebab-case-slug>");
  process.exit(1);
}

const root = resolve(import.meta.dirname);
const templateDir = join(root, "shallow-vs-deep-copy");
const targetDir = join(root, slug);

if (existsSync(targetDir)) {
  console.error(`Target already exists: ${targetDir}`);
  process.exit(1);
}

mkdirSync(targetDir, { recursive: true });
cpSync(templateDir, targetDir, {
  recursive: true,
  filter: (src) => !src.endsWith(".mp4") && !src.includes("snapshots"),
});

const configPath = join(targetDir, "reel-config.json");
const config = JSON.parse(readFileSync(configPath, "utf8"));
config.slug = slug;
config.title = slug.replaceAll("-", " ");
writeFileSync(configPath, JSON.stringify(config, null, 2) + "\n", "utf8");

console.log(`Created new reel project: ${targetDir}`);
console.log("Next:");
console.log("  1. Update index.html (VO strip + title) and compositions/*.html");
console.log(`  2. Check:  node ../hyperframes/packages/cli/dist/cli.js check "${targetDir}"`);
console.log(`  3. Render: node ../hyperframes/packages/cli/dist/cli.js render "${targetDir}" --output "${targetDir}\\output.mp4" --fps 30`);
