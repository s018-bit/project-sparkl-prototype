import assert from "node:assert/strict";
import fs from "node:fs";

const dataset = JSON.parse(fs.readFileSync(new URL("../data/sample_records.json", import.meta.url), "utf8"));
const html = fs.readFileSync(new URL("../student-directory/index.html", import.meta.url), "utf8");
const checklist = fs.readFileSync(new URL("../TEST_CHECKLIST.md", import.meta.url), "utf8");

// Extract and run real pure helpers from student-directory/index.html
const s = html.indexOf("// [PURE_HELPERS_START]") + "// [PURE_HELPERS_START]".length;
const e = html.indexOf("// [PURE_HELPERS_END]");
assert.ok(s > 0 && e > s, "Pure helper block must exist in index.html");
const load = new Function(`${html.slice(s, e)}
return { SUBJECTS, CATEGORIES, computeAttendanceTotals, formatLevelBadge, buildPeriodicRowsHtml, saveObservation, getStudentObservations, buildObservationsHtml };`);
const h = load();

// 1. Privacy & record count: at least 2 distinct records + 1 missing-data case
assert.equal(dataset.dataset_meta.is_simulated, true);
assert.equal(dataset.dataset_meta.contains_real_child_data, false);
assert.equal(dataset.dataset_meta.sparkl_official_terms_available, false);
assert.ok(dataset.students.length >= 3, "Must include at least 2 distinct records plus a missing-data case");
assert.ok(dataset.dataset_meta.assumptions_needing_confirmation.length >= 3);

const sim101 = dataset.students.find((x) => x.fictional_student_id === "SIM-101");
const sim102 = dataset.students.find((x) => x.fictional_student_id === "SIM-102");
const sim103 = dataset.students.find((x) => x.fictional_student_id === "SIM-103");
assert.equal(sim103.is_missing_data_case, true);

// 2. Verify monthly and yearly attendance totals match sample entries across all 3 records
assert.deepEqual(h.computeAttendanceTotals(sim101.academic_years[0].months[0].attendance_dates), { attended: 5, missed: 1, total: 6, rate: "83%" });
assert.deepEqual(h.computeAttendanceTotals(sim101.academic_years[0].months[1].attendance_dates), { attended: 7, missed: 1, total: 8, rate: "88%" });
assert.deepEqual(h.computeAttendanceTotals(sim101.academic_years[0].months.flatMap((m) => m.attendance_dates)), { attended: 12, missed: 2, total: 14, rate: "86%" });

assert.deepEqual(h.computeAttendanceTotals(sim102.academic_years[0].months[0].attendance_dates), { attended: 3, missed: 1, total: 4, rate: "75%" });
assert.deepEqual(h.computeAttendanceTotals(sim102.academic_years[0].months[1].attendance_dates), { attended: 2, missed: 2, total: 4, rate: "50%" });
assert.deepEqual(h.computeAttendanceTotals(sim102.academic_years[0].months.flatMap((m) => m.attendance_dates)), { attended: 5, missed: 3, total: 8, rate: "63%" });

assert.deepEqual(h.computeAttendanceTotals(sim103.academic_years[0].months[0].attendance_dates), { attended: 1, missed: 1, total: 2, rate: "50%" });
assert.deepEqual(h.computeAttendanceTotals(sim103.academic_years[0].months[1].attendance_dates), { attended: 0, missed: 0, total: 0, rate: "No Data" });
assert.deepEqual(h.computeAttendanceTotals(sim103.academic_years[0].months.flatMap((m) => m.attendance_dates)), { attended: 1, missed: 1, total: 2, rate: "50%" });

// 3. Verify subjects, periods, and blank sections never appear as real results
for (const subj of ["Kannada", "English", "Mathematics"]) {
  assert.ok(sim101.subjects[subj].starting_level.level.includes("[Placeholder"));
  assert.ok(sim103.subjects[subj].starting_level.period.includes("2026-27"));
}
const sim103MathBadge = h.formatLevelBadge(sim103.subjects.Mathematics.starting_level.level, null, sim103.subjects.Mathematics.starting_level.period);
assert.ok(sim103MathBadge.includes("Not Recorded (Blank — Not a Real Result)"));
const sim103PeriodicHtml = h.buildPeriodicRowsHtml(sim103.subjects);
assert.ok(sim103PeriodicHtml.includes("No periodic check recorded") && sim103PeriodicHtml.includes("Not Recorded (Blank — Not a Real Result)"));

const sim103ObsHtml = h.buildObservationsHtml(sim103.educator_observations, sim103);
assert.ok(sim103ObsHtml.includes("This blank section is not a completed result."));

// 4. Verify observation saving links to student record without leaking across students
const mem = new Map();
const mockStorage = { getItem: (k) => mem.get(k) || null, setItem: (k, v) => mem.set(k, String(v)) };
const saved = h.saveObservation(mockStorage, "SIM-101", { category: "Memory", date: "2026-12-18", note: "Recalls Kannada syllables across sessions." });
assert.ok(saved && saved.student_id === "SIM-101");
assert.ok(h.getStudentObservations(mockStorage, dataset.students, "SIM-101").some((o) => o.observation_id === saved.observation_id));
assert.ok(!h.getStudentObservations(mockStorage, dataset.students, "SIM-103").some((o) => o.observation_id === saved.observation_id));

// 5. Verify unified navigation, section ids, and checklist documentation
for (const pat of [/id="journeyNav"/, /id="attendanceSection"/, /id="learningSection"/, /id="observationsSection"/, /id="assumptionsSection"/, /id="jumpToRecordedBtn"/]) {
  assert.match(html, pat);
}
assert.ok(checklist.includes("SIM-101") && checklist.includes("SIM-102") && checklist.includes("SIM-103"));
assert.ok(checklist.includes("Issues Found & Fixed") && checklist.includes("Assumptions Needing Confirmation"));

console.log("PASS: Connected student-record journey verified across SIM-101, SIM-102, and missing-data case SIM-103.");
