import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const sw = readFileSync(new URL("../sw.js", import.meta.url), "utf8");
const manifest = JSON.parse(readFileSync(new URL("../manifest.webmanifest", import.meta.url), "utf8"));

const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)]
  .map(match => match[1])
  .filter(source => source.trim());
assert.equal(scripts.length, 1, "Expected one inline game script");
new Function(scripts[0]);
new Function(sw);

const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map(match => match[1]);
assert.equal(new Set(ids).size, ids.length, "Duplicate HTML IDs found");

const bankStart = html.indexOf("const BANK = [");
assert.notEqual(bankStart, -1, "Question bank not found");
const arrayStart = html.indexOf("[", bankStart);
let depth = 0;
let insideString = false;
let quote = "";
let escaped = false;
let arrayEnd = -1;
for (let i = arrayStart; i < html.length; i++) {
  const char = html[i];
  if (insideString) {
    if (escaped) escaped = false;
    else if (char === "\\") escaped = true;
    else if (char === quote) insideString = false;
    continue;
  }
  if (char === '"' || char === "'" || char === String.fromCharCode(96)) {
    insideString = true;
    quote = char;
    continue;
  }
  if (char === "[") depth++;
  else if (char === "]" && --depth === 0) {
    arrayEnd = i + 1;
    break;
  }
}
assert.notEqual(arrayEnd, -1, "Question bank array is not closed");
const bank = new Function("return (" + html.slice(arrayStart, arrayEnd) + ")")();
assert.equal(bank.length, 12, "Expected 12 categories");
assert.equal(bank.reduce((total, category) => total + category[1].length, 0), 100, "Expected 100 questions");

for (const category of bank) {
  assert.ok(category[1].length > 0, "Empty category: " + category[0]);
  const questionSet = new Set();
  for (const [question, answers, points] of category[1]) {
    assert.ok(question.trim(), "Empty question");
    assert.equal(answers.length, 5, "Every question must have five answers: " + question);
    assert.equal(points.length, 5, "Answer/point count mismatch: " + question);
    assert.equal(points.reduce((sum, value) => sum + value, 0), 100, "Points must total 100: " + question);
    assert.ok(points.every((value, index) => Number.isInteger(value) && value >= 0 && (!index || value <= points[index - 1])), "Points must be descending integers: " + question);
    assert.equal(new Set(answers.map(answer => answer.trim().toLowerCase())).size, 5, "Duplicate answer: " + question);
    assert.ok(answers.every(answer => typeof answer === "string" && answer.trim()), "Empty answer: " + question);
    const normalized = question.trim().toLowerCase();
    assert.ok(!questionSet.has(normalized), "Duplicate question: " + question);
    questionSet.add(normalized);
  }
}

assert.equal(manifest.name, "١٠٠ کەس — یاری کوردی");
assert.equal(manifest.short_name, "١٠٠ کەس");
assert.equal(manifest.lang, "ckb");
assert.equal(manifest.dir, "rtl");
assert.match(sw, /100kes-krd-v120/);
assert.match(sw, /key\.startsWith\(appPrefix\)/);
assert.match(scripts[0], /x\.conn===c/);
assert.match(scripts[0], /roundPlayerPoints/);
assert.match(scripts[0], /clearTimeout\(autoNextTimer\)/);
assert.doesNotMatch(scripts[0], /window\.open\s*\(/, "Share must not force players into a new browser tab");

console.log("Zangola validation passed: 100 questions, 12 categories, five answers and 100 points per question.");
