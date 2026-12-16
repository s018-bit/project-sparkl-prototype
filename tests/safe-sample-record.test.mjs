import assert from "node:assert/strict";
import fs from "node:fs";

const dataset = JSON.parse(fs.readFileSync(new URL("../data/sample_records.json", import.meta.url), "utf8"));

assert.equal(dataset.dataset_meta.is_simulated, true);
assert.equal(dataset.dataset_meta.contains_real_child_data, false);
assert.ok(Array.isArray(dataset.dataset_meta.needs_confirmation_from_staff) && dataset.dataset_meta.needs_confirmation_from_staff.length >= 3);

const expectedCategories = [
  "General Development",
  "Behaviour",
  "Memory",
  "Language Proficiency",
  "Comprehension",
  "Conceptual Understanding"
];
assert.deepEqual(dataset.dataset_meta.observation_categories, expectedCategories);

const observedCategories = new Set();
for (const student of dataset.students) {
  assert.match(student.fictional_student_id, /^SIM-\d+$/);
  assert.ok(student.centre_label.includes("[SIM]"));
  assert.equal(student.is_simulated, true);
  assert.equal(student.contains_real_child_data, false);
  assert.ok(Array.isArray(student.placeholder_confirmation_notes) && student.placeholder_confirmation_notes.length >= 1);

  for (const yr of student.academic_years) {
    for (const m of yr.attendance_by_month) {
      const attendedCount = m.attendance_dates.filter((s) => s.status === "Attended").length;
      const missedCount = m.attendance_dates.filter((s) => s.status === "Missed").length;
      assert.equal(attendedCount, m.sessions_attended);
      assert.equal(missedCount, m.sessions_missed);
    }
    for (const subj of ["Kannada", "English", "Mathematics"]) {
      const rec = yr.subjects[subj];
      assert.ok(rec.starting_level && rec.ending_level && Array.isArray(rec.periodic_assessments));
    }
    for (const obs of yr.educator_observations) {
      assert.ok(expectedCategories.includes(obs.category));
      observedCategories.add(obs.category);
    }
  }
}

assert.deepEqual([...observedCategories].sort(), [...expectedCategories].sort());
console.log("PASS: Safe simulated sample records verified with all 6 observation categories and placeholder confirmation notes.");
