import assert from "node:assert/strict";
import fs from "node:fs";

const dataset = JSON.parse(fs.readFileSync(new URL("../data/sample_records.json", import.meta.url), "utf8"));
const html = fs.readFileSync(new URL("../student-directory/index.html", import.meta.url), "utf8");

assert.equal(dataset.dataset_meta.is_simulated, true);
assert.equal(dataset.dataset_meta.contains_real_child_data, false);
assert.equal(dataset.dataset_meta.sparkl_official_terms_available, false);

for (const student of dataset.students) {
  for (const subj of ["Kannada", "English", "Mathematics"]) {
    const rec = student.subjects[subj];
    assert.equal(rec.starting_level.is_placeholder, true);
    assert.ok(rec.starting_level.level.includes("[Placeholder") && rec.starting_level.period);
    assert.equal(rec.ending_level.is_placeholder, true);
    assert.ok(rec.ending_level.level.includes("[Placeholder") && rec.ending_level.period);
    for (const pa of rec.periodic_assessments) {
      assert.equal(pa.is_placeholder, true);
      assert.ok(pa.period && pa.date && pa.level.includes("[Placeholder"));
    }
  }
}

for (const pattern of [/id="startingEndingSection"/, /id="periodicAssessmentsSection"/, /id="placeholderGuardrailNotice"/, /badge-placeholder/]) {
  assert.match(html, pattern);
}
console.log("PASS: Unconfirmed SparkL terms clearly marked as [Placeholder] in both sample records and UI display across Kannada, English, and Mathematics.");
