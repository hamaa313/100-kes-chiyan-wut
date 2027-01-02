import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const root = new URL("../", import.meta.url);
const html = readFileSync(new URL("index.html", root), "utf8");
const sw = readFileSync(new URL("sw.js", root), "utf8");
const manifest = JSON.parse(readFileSync(new URL("manifest.webmanifest", root), "utf8"));
const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map(m => m[1]).filter(s => s.trim());
assert.equal(scripts.length, 1, "Expected one inline application script");
new Function(scripts[0]);
new Function(sw);
const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map(m => m[1]);
assert.equal(new Set(ids).size, ids.length, "Duplicate HTML IDs");
const start = html.indexOf("const BANK = [");
assert.notEqual(start, -1, "Question bank missing");
const arrayStart = html.indexOf("[", start);
let depth = 0, quote = "", inString = false, escaped = false, end = -1;
for (let i = arrayStart; i < html.length; i++) {
  const c = html[i];
  if (inString) {
    if (escaped) escaped = false;
    else if (c === "\\") escaped = true;
    else if (c === quote) inString = false;
    continue;
  }
  if (c === '"' || c === "'" || c === String.fromCharCode(96)) { inString = true; quote = c; continue; }
  if (c === "[") depth++;
  else if (c === "]" && --depth === 0) { end = i + 1; break; }
}
assert.notEqual(end, -1, "Question bank array not closed");
const bank = new Function("return (" + html.slice(arrayStart, end) + ")")();
assert.equal(bank.length, 12, "Expected 12 categories");
assert.equal(bank.reduce((n, c) => n + c[1].length, 0), 120, "Expected 120 questions");
assert.ok(bank.every(category => category[1].length === 10), "Each category must contain 10 questions");
for (const category of bank) {
  assert.ok(category[1].length > 0, "Empty category");
  const seen = new Set();
  for (const [question, answers, points] of category[1]) {
    assert.ok(question.trim(), "Empty question");
    assert.ok(answers.length >= 5 && answers.length <= 8, "Invalid answer count: " + question);
    assert.equal(points.length, answers.length, "Point count mismatch: " + question);
    assert.equal(points.reduce((a, b) => a + b, 0), 100, "Points not totaling 100: " + question);
    assert.ok(points.every((p, i) => Number.isInteger(p) && p >= 0 && (!i || p <= points[i - 1])), "Points not descending: " + question);
    assert.equal(new Set(answers.map(a => a.trim().toLowerCase())).size, answers.length, "Duplicate answer: " + question);
    assert.ok(answers.every(a => typeof a === "string" && a.trim()), "Empty answer: " + question);
    const key = question.trim().toLowerCase();
    assert.ok(!seen.has(key), "Duplicate question: " + question);
    seen.add(key);
  }
}
assert.equal(manifest.name, "١٠٠ کەس — یاری کوردی");
assert.equal(manifest.lang, "ckb");
assert.equal(manifest.dir, "rtl");
assert.match(sw, /100kes-krd-v122/);
assert.match(scripts[0], /already=players\.find/);
assert.match(scripts[0], /safe\.pool=safe\.pool\.map/);
assert.match(scripts[0], /p\.conn===c/);
assert.doesNotMatch(scripts[0], /window\.open\s*\(/);
assert.match(scripts[0], /answers\.length<5\|\|answers\.length>8/);
assert.match(scripts[0], /q\.a\.map\(\(a,i\)/);
assert.doesNotMatch(scripts[0], /a\.slice\(0,5\)/, "Question sanitizer must not truncate answers");
console.log("Zangola validation passed: source syntax, service worker, manifest, IDs and all 120 questions with 5–8 answers.");
