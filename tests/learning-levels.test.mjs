import assert from "node:assert/strict";
import fs from "node:fs";

const dataset = JSON.parse(fs.readFileSync(new URL("../data/sample_records.json", import.meta.url), "utf8"));
const html = fs.readFileSync(new URL("../student-directory/index.html", import.meta.url), "utf8");

assert.equal(dataset.dataset_meta.is_simulated, true);
assert.equal(dataset.dataset_meta.contains_real_child_data, false);

for (const student of dataset.students) {
  for (const subj of ["Kannada", "English", "Mathematics"]) {
    const rec = student.subjects[subj];
    assert.ok(rec.starting_level && rec.starting_level.level && rec.starting_level.period_label, `${subj} must have starting level & period`);
    assert.ok(rec.ending_level && rec.ending_level.level && rec.ending_level.period_label, `${subj} must have ending level & period`);
    assert.ok(Array.isArray(rec.periodic_assessments) && rec.periodic_assessments.length >= 1, `${subj} must have periodic assessments`);
    for (const pa of rec.periodic_assessments) {
      assert.ok(pa.period_label && pa.date && pa.level, `${subj} periodic check must include period_label, date, and level`);
    }
  }
}

for (const pattern of [/id="learningProgressSection"/, /id="startingEndingLevelsContainer"/, /id="periodicAssessmentsContainer"/, /id="placeholderRuleNotice"/]) {
  assert.match(html, pattern);
}
console.log("PASS: Starting/ending learning levels and period-labelled periodic assessments verified for Kannada, English, and Mathematics.");
