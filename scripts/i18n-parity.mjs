// i18n key-parity guard.
//
// Every translation map in apps/web/src/lib/i18n.ts is a Record<AppLocale, X> of
// the shape { en: {...}, de: {...}, fr: {...} }. A missing key in one locale
// renders as `undefined` in the UI — a silent, ugly bug. This check imports the
// maps and asserts all three locales expose exactly the same keys, so a future
// edit that forgets a DE/FR string fails fast (CI / pre-deploy) instead of
// shipping a blank label.
//
// Run: node --experimental-strip-types scripts/i18n-parity.mjs
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
const i18nPath = path.join(here, "..", "apps", "web", "src", "lib", "i18n.ts");
const mod = await import(new URL(`file://${i18nPath.replace(/\\/g, "/")}`).href);

const LOCALES = ["en", "de", "fr"];
const isLocaleMap = (v) =>
  v && typeof v === "object" && !Array.isArray(v) &&
  LOCALES.every((l) => v[l] && typeof v[l] === "object") &&
  Object.keys(v).sort().join(",") === "de,en,fr";

let checked = 0;
let failures = 0;

for (const [name, value] of Object.entries(mod)) {
  if (!isLocaleMap(value)) continue;
  checked++;
  const keySets = Object.fromEntries(LOCALES.map((l) => [l, new Set(Object.keys(value[l]))]));
  const union = new Set(LOCALES.flatMap((l) => [...keySets[l]]));
  const problems = [];
  for (const key of union) {
    const missingIn = LOCALES.filter((l) => !keySets[l].has(key));
    if (missingIn.length > 0) problems.push(`  • "${key}" missing in: ${missingIn.join(", ")}`);
  }
  if (problems.length > 0) {
    failures++;
    console.error(`\n[FAIL] ${name} — locale key mismatch:`);
    console.error(problems.join("\n"));
  }
}

if (failures > 0) {
  console.error(`\ni18n parity: ${failures} of ${checked} maps have mismatched locale keys.`);
  process.exit(1);
}
console.log(`i18n parity OK — all ${checked} translation maps have identical keys across ${LOCALES.join("/")}.`);
