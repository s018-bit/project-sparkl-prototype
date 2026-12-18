import assert from "node:assert/strict";
import fs from "node:fs";

const dataset = JSON.parse(fs.readFileSync(new URL("../data/sample_records.json", import.meta.url), "utf8"));
const html = fs.readFileSync(new URL("../student-directory/index.html", import.meta.url), "utf8");

const requiredCategories = [
  "General Development",
  "Behaviour",
  "Memory",
  "Language Proficiency",
  "Comprehension",
  "Conceptual Understanding"
];

assert.equal(dataset.dataset_meta.is_simulated, true);
assert.equal(dataset.dataset_meta.contains_real_child_data, false);
assert.deepEqual(dataset.dataset_meta.observation_categories, requiredCategories);

const seen = new Set();
for (const student of dataset.students) {
  assert.match(student.fictional_student_id, /^SIM-\d+$/);
  assert.equal(student.contains_real_child_data, false);
  for (const obs of student.educator_observations) {
    assert.equal(obs.student_id, student.fictional_student_id);
    assert.match(obs.date, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(requiredCategories.includes(obs.category));
    assert.ok(obs.note.trim().length > 0);
    seen.add(obs.category);
  }
}
assert.deepEqual([...seen].sort(), [...requiredCategories].sort());

for (const cat of requiredCategories) {
  assert.ok(html.includes(`value="${cat}"`), `Form must include category: ${cat}`);
}

for (const pat of [
  /id="obsStudentId"/,
  /id="linkedStudentLabel"/,
  /id="observationForm"/,
  /id="obsCategory"/,
  /id="obsDate"/,
  /id="obsNote"/,
  /id="observationsList"/,
  /class="cat-badge">Category:/,
  /class="student-link-badge">Student Record:/,
  /class="obs-date">Date:/,
  /data-student-id="/,
  /localStorage\.setItem/
]) {
  assert.match(html, pat, `Missing pattern: ${pat}`);
}
console.log("PASS: Student-record link, visible saved category label, date, all 6 categories, saving, and privacy guardrails verified.");
