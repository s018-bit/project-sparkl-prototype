import assert from "node:assert/strict";
import fs from "node:fs";

const dataset = JSON.parse(fs.readFileSync(new URL("../data/sample_records.json", import.meta.url), "utf8"));

// 1. Verify privacy guardrails and staff-confirmation metadata
assert.equal(dataset.dataset_meta.is_simulated, true, "Dataset must be flagged as simulated");
assert.ok(Array.isArray(dataset.dataset_meta.needs_confirmation_from_staff) && dataset.dataset_meta.needs_confirmation_from_staff.length >= 3, "Must note what needs confirmation from staff");

const expectedCategories = [
  "General Development",
  "Behaviour",
  "Memory",
  "Language Proficiency",
  "Comprehension",
  "Conceptual Understanding"
];
assert.deepEqual(dataset.dataset_meta.observation_categories, expectedCategories, "Must list all 6 brief observation categories");

// 2. Verify simulated records cover attendance dates, Kannada/English/Mathematics levels, periodic assessments, and observations
assert.ok(dataset.students.length >= 3, "Expected at least 3 simulated student records");
const observedCategories = new Set();

for (const student of dataset.students) {
  assert.match(student.student_uid, /^SIM-\d+$/, "Student identifier must be fictional (SIM-XXX)");
  assert.ok(student.full_name.includes("[SIM]"), "Student name must carry [SIM] marker");
  assert.ok(student.centre_id && student.centre_label.includes("[SIM]"), "Centre label must be included and marked [SIM]");
  assert.equal(student.is_simulated, true, "Each student record must be flagged is_simulated: true");

  for (const yr of student.academic_years) {
    assert.ok(Array.isArray(yr.attendance_by_month) && yr.attendance_by_month.length >= 1, "Attendance by month must be present");
    for (const m of yr.attendance_by_month) {
      const attendedCount = m.sessions.filter((s) => s.status === "Attended").length;
      const missedCount = m.sessions.filter((s) => s.status === "Missed").length;
      assert.equal(attendedCount, m.sessions_attended, `Attended session dates must match total in ${student.student_uid} ${m.month_id}`);
      assert.equal(missedCount, m.sessions_missed, `Missed session dates must match total in ${student.student_uid} ${m.month_id}`);
    }

    for (const subj of ["Kannada", "English", "Mathematics"]) {
      const rec = yr.subjects[subj];
      assert.ok(rec.starting_level && rec.ending_level && Array.isArray(rec.periodic_assessments), `Missing levels/periodic assessments for ${subj} in ${student.student_uid}`);
    }

    for (const obs of yr.educator_observations) {
      assert.ok(expectedCategories.includes(obs.category), `Unexpected observation category: ${obs.category}`);
      assert.ok(obs.date && obs.note, "Observation must include date and plain-language note");
      observedCategories.add(obs.category);
    }
  }
}

assert.deepEqual([...observedCategories].sort(), [...expectedCategories].sort(), "Sample records must include examples across all 6 observation categories");
console.log("PASS: Safe simulated sample records verified (fictional UIDs, centre labels, attendance dates, Kannada/English/Mathematics levels & assessment periods, all 6 observation categories, and staff confirmation notes).");
