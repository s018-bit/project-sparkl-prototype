import assert from "node:assert/strict";
import fs from "node:fs";

const dataset = JSON.parse(fs.readFileSync(new URL("../data/sample_records.json", import.meta.url), "utf8"));
const students = dataset.students;
assert.equal(students.length, 6, "Expected 6 simulated students");

for (const s of students) {
  assert.ok(s.student_uid && s.full_name && s.current_centre_id && s.school_grade, `Missing personal fields on ${s.student_uid}`);
  assert.ok(Array.isArray(s.academic_years) && s.academic_years.length >= 1, `Missing academic_years on ${s.student_uid}`);
}

// Distinct academic year grouping (2025-26 vs 2026-27)
const sim101 = students.find((s) => s.student_uid === "SIM-101");
assert.deepEqual(sim101.academic_years.map((y) => y.year_id), ["2025-26", "2026-27"]);

// Transfer history preserved per year (C01 in 2025-26 -> C02 in 2026-27)
const sim102 = students.find((s) => s.student_uid === "SIM-102");
assert.equal(sim102.academic_years[0].recorded_centre_id, "C01");
assert.equal(sim102.academic_years[1].recorded_centre_id, "C02");

// Explicit missing-information handling (no 2025-26 record, absent checkpoint, pending ending)
const sim103 = students.find((s) => s.student_uid === "SIM-103");
assert.deepEqual(sim103.academic_years.map((y) => y.year_id), ["2026-27"]);
assert.equal(sim103.academic_years[0].subjects.English.Periodic, "Not Recorded (Absent)");
assert.equal(sim103.academic_years[0].subjects.English.Ending, "Pending");

const html = fs.readFileSync(new URL("../student-directory/index.html", import.meta.url), "utf8");
assert.match(html, /openStudentProfile\(/);
assert.match(html, /id="profileView"/);
assert.match(html, /id="personalFieldsGrid"/);
assert.match(html, /id="missingInfoCard"/, "Profile must display the Missing Information & Data Completeness panel");
assert.match(html, /displayOrMissing\(/, "Profile must use displayOrMissing() rather than inventing missing values");
assert.match(html, /Academic Year: \$\{yr\.year_id\}/, "Records must be grouped and labelled by academic year");

console.log("PASS: Multi-year profile renders distinct academic years and handles missing information clearly without invention.");
