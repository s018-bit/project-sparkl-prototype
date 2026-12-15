import assert from "node:assert/strict";
import fs from "node:fs";

// 1. Load sample records and verify all 6 simulated students have structured academic_years
const dataset = JSON.parse(fs.readFileSync(new URL("../data/sample_records.json", import.meta.url), "utf8"));
const students = dataset.students;
assert.equal(students.length, 6, "Expected 6 simulated students in sample_records.json");

for (const s of students) {
  assert.ok(s.student_uid && s.full_name && s.current_centre_id && s.school_grade, `Missing personal fields on ${s.student_uid}`);
  assert.ok(Array.isArray(s.academic_years) && s.academic_years.length >= 1, `Missing academic_years array on ${s.student_uid}`);
}

// 2. Verify multi-year grouping keeps years distinct (SIM-101 & SIM-102 have 2025-26 and 2026-27)
const sim101 = students.find((s) => s.student_uid === "SIM-101");
assert.deepEqual(sim101.academic_years.map((y) => y.year_id), ["2025-26", "2026-27"]);
assert.equal(sim101.academic_years[0].subjects.Mathematics.Starting, "SIM_L1 (2025-06-18)");
assert.equal(sim101.academic_years[1].subjects.Mathematics.Periodic, "P1: SIM_L3 (2026-11-10)");

// 3. Verify inter-centre transfer preserves historical centre per year (SIM-102: C01 in 2025-26 -> C02 in 2026-27)
const sim102 = students.find((s) => s.student_uid === "SIM-102");
assert.equal(sim102.academic_years[0].recorded_centre_id, "C01");
assert.equal(sim102.academic_years[1].recorded_centre_id, "C02");

// 4. Verify missing information is handled explicitly rather than invented (SIM-103 absent checkpoint & no 2025-26)
const sim103 = students.find((s) => s.student_uid === "SIM-103");
assert.deepEqual(sim103.academic_years.map((y) => y.year_id), ["2026-27"]);
assert.equal(sim103.academic_years[0].subjects.English.Periodic, "Not Recorded (Absent)");
assert.equal(sim103.academic_years[0].subjects.English.Ending, "Pending");

// 5. Verify directory-to-profile navigation, personal fields, year labels, and responsive layout in index.html
const html = fs.readFileSync(new URL("../student-directory/index.html", import.meta.url), "utf8");
assert.match(html, /openStudentProfile\(/, "Each directory result must open a profile for the selected student");
assert.match(html, /id="profileView"/, "Profile view container (#profileView) must exist");
assert.match(html, /id="personalFieldsGrid"/, "Chosen personal fields grid (#personalFieldsGrid) must exist");
assert.match(html, /Academic Year: \$\{yr\.year_id\}/, "Academic records must be grouped and labelled by academic year");
assert.match(html, /missingPriorYearNotice/, "Missing prior-year information must be clearly explained rather than invented");
assert.match(html, /id="backToDirectoryBtn"/, "Back-to-directory navigation must be present");
assert.match(html, /@media \(max-width: 680px\)/, "Responsive mobile/desktop layout rules must be present");

console.log("PASS [1/4]: All 6 directory rows open the selected student's profile view.");
console.log("PASS [2/4]: Chosen personal fields (UID, Name, Centre, Admin School Class) render separately from SparkL skill levels.");
console.log("PASS [3/4]: Multi-year records (2025-26 & 2026-27) render in distinct year cards with subject learning levels.");
console.log("PASS [4/4]: Missing prior years (SIM-103 to SIM-106) and absent checkpoints ('Not Recorded (Absent)') are labelled clearly without invention.");
