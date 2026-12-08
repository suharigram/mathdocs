import { sections } from "../lib/content";

let problems = 0;
let missingChoices: string[] = [];
let missingHints: string[] = [];
let badCorrect: string[] = [];
let fewChoices: string[] = [];
let answerMismatch: string[] = [];

const norm = (s: string) => s.replace(/\s+/g, "").toLowerCase();

for (const s of sections) {
  for (const p of s.problems) {
    problems++;
    const key = `${s.slug}/${p.id}`;
    if (!p.choices || p.choices.length === 0) {
      missingChoices.push(key);
      continue;
    }
    if (p.choices.length < 4) fewChoices.push(`${key} (${p.choices.length})`);
    const correct = p.choices.filter((c) => c.correct);
    if (correct.length !== 1) {
      badCorrect.push(`${key} (${correct.length} correct)`);
    } else {
      const a = norm(p.answer.ru);
      const c = norm(correct[0].text);
      if (!a.includes(c) && !c.includes(a)) {
        answerMismatch.push(`${key}: ответ="${p.answer.ru}" вариант="${correct[0].text}"`);
      }
    }
    if (!p.hints || p.hints.length < 2) {
      missingHints.push(key);
    }
  }
}

console.log(`Всего задач: ${problems}`);
console.log(`Без вариантов: ${missingChoices.length}`);
if (missingChoices.length) console.log("  " + missingChoices.join(", "));
console.log(`Меньше 4 вариантов: ${fewChoices.length}`);
if (fewChoices.length) console.log("  " + fewChoices.join(", "));
console.log(`Не ровно 1 верный: ${badCorrect.length}`);
if (badCorrect.length) console.log("  " + badCorrect.join(", "));
console.log(`Без подсказок (<2): ${missingHints.length}`);
if (missingHints.length) console.log("  " + missingHints.join(", "));
console.log(`Верный вариант не совпал с ответом (проверить): ${answerMismatch.length}`);
if (answerMismatch.length) console.log("  " + answerMismatch.join("\n  "));

const ok =
  missingChoices.length === 0 &&
  badCorrect.length === 0 &&
  missingHints.length === 0;
console.log(ok ? "\n✓ Все задачи интерактивны." : "\n✗ Есть задачи, требующие доработки.");
process.exit(ok ? 0 : 1);