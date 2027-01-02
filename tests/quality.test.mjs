import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");

function readBank(source) {
  const startToken = "const BANK = ";
  const start = source.indexOf(startToken);
  assert.notEqual(start, -1, "question bank declaration exists");
  const arrayStart = start + startToken.length;
  const endToken = ";\nconst QUESTION_QUALITY_REVISION";
  const end = source.indexOf(endToken, arrayStart);
  assert.notEqual(end, -1, "question bank has a clear end marker");
  return JSON.parse(source.slice(arrayStart, end));
}

function normalize(value) {
  return String(value).normalize("NFKD").toLocaleLowerCase()
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ").trim().replace(/\s+/g, " ");
}

test("all inline JavaScript parses without syntax errors", () => {
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  assert.ok(scripts.length > 0, "inline game script exists");
  for (const [index, match] of scripts.entries()) {
    assert.doesNotThrow(() => new vm.Script(match[1], { filename: `inline-script-${index}.js` }));
  }
});

test("question bank has the expected 12 categories and 100 questions", () => {
  const bank = readBank(html);
  assert.equal(bank.length, 12);
  assert.equal(bank.reduce((sum, category) => sum + category[1].length, 0), 100);
});

test("every question has 5–8 distinct answers and integer points totaling 100", () => {
  const bank = readBank(html);
  for (const [category, questions] of bank) {
    for (const [index, question] of questions.entries()) {
      assert.equal(question.length, 3, `${category} question ${index + 1}: tuple shape`);
      assert.ok(question[0].trim(), `${category} question ${index + 1}: prompt is not empty`);
      assert.ok(question[1].length >= 5 && question[1].length <= 8, `${category} question ${index + 1}: answer count`);
      assert.equal(question[1].length, question[2].length, `${category} question ${index + 1}: answer/score count`);
      assert.equal(new Set(question[1].map(normalize)).size, question[1].length, `${category} question ${index + 1}: duplicate answers`);
      assert.ok(question[2].every((points) => Number.isInteger(points) && points >= 0), `${category} question ${index + 1}: points are non-negative integers`);
      assert.equal(question[2].reduce((sum, points) => sum + points, 0), 100, `${category} question ${index + 1}: points total 100`);
      assert.ok(!/^(پرسیاری نوێ|وەڵامی یەکەم|وەڵامی دووەم)$/.test(question[0]), "placeholder question text is not allowed");
    }
  }
});

test("question prompts are unique across the entire bank", () => {
  const bank = readBank(html);
  const prompts = bank.flatMap(([, questions]) => questions.map(([prompt]) => normalize(prompt)));
  assert.equal(new Set(prompts).size, prompts.length, "duplicate question prompts found");
});

test("match setup is fixed at five rounds and judge question editing is highlighted", () => {
  assert.match(html, /<select id="roundCount"[^>]*disabled[^>]*><option value="5" selected>5<\/option><\/select>/);
  assert.match(html, /const rounds=Math\.min\(5,pool\.length\)/);
  assert.match(html, /id="zangola-question-edit-highlight"/);
  assert.match(html, /button\[onclick="editQuestion\(\)"\]/);
});

test("judge has one visible main timer and strike counter beside it", () => {
  assert.match(html, /id="statusStrikes"/);
  assert.match(html, /id="clock"/);
  assert.match(html, /body\.host-view #hostPanel \.judge-timer\{display:none!important\}/);
});

test("saved question edits are restored safely on reload", () => {
  assert.match(html, /function isValidSavedQuestionBank\(data\)/);
  assert.match(html, /localStorage\.getItem\("100prsyar\.bank"\)/);
  assert.match(html, /parsedBank\.forEach\(\(category,index\)=>\{BANK\[index\]\[1\]=category\[1\]\}\)/);
  assert.match(html, /100prsyar\.bank\.invalidBackup/);
});

test("question editor rejects duplicate prompts across categories", () => {
  assert.match(html, /BANK\.some\(\(category,c\)=>category\[1\]\.some\(\(question,i\)=>/);
  assert.match(html, /ئەم پرسیارە پێشتر لە بەشێکدا هەیە/);
});

test("offline same-device play is reachable from the home screen", () => {
  assert.match(html, /class="home-action home-local" onclick="startJudge\(\)"/);
  assert.match(html, /id="zangola-local-play-entry"/);
  assert.match(html, /function startJudge\(\)\{host=true;room="LOCAL"/);
});
