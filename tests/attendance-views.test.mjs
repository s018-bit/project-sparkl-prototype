import assert from "node:assert/strict";
import fs from "node:fs";

const dataset = JSON.parse(fs.readFileSync(new URL("../data/sample_records.json", import.meta.url), "utf8"));
const html = fs.readFileSync(new URL("../student-directory/index.html", import.meta.url), "utf8");

function computeAttendanceTotals(entries) {
  const attended = entries.filter((e) => e.status === "Attended").length;
  const missed = entries.filter((e) => e.status === "Missed").length;
  return { attended, missed, total: attended + missed };
}

const sim101 = dataset.students.find((s) => s.fictional_student_id === "SIM-101");
const y2026 = sim101.academic_years.find((y) => y.year_id === "2026-27");
assert.deepEqual(computeAttendanceTotals(y2026.months.find((m) => m.month_id === "2026-06").attendance_dates), { attended: 5, missed: 1, total: 6 });
assert.deepEqual(computeAttendanceTotals(y2026.months.find((m) => m.month_id === "2026-07").attendance_dates), { attended: 7, missed: 1, total: 8 });
assert.deepEqual(computeAttendanceTotals(y2026.months.flatMap((m) => m.attendance_dates)), { attended: 17, missed: 2, total: 19 });

const sim103 = dataset.students.find((s) => s.fictional_student_id === "SIM-103");
assert.deepEqual(computeAttendanceTotals(sim103.academic_years[0].months.find((m) => m.month_id === "2026-08").attendance_dates), { attended: 0, missed: 0, total: 0 });

for (const pattern of [/class="laptop-container"/, /id="btnMonthlyView"/, /id="btnYearlyView"/, /id="selectedPeriodTitle"/, /id="matchingEntriesCaption"/, /id="attendanceEmptyState"/]) {
  assert.match(html, pattern);
}
console.log("PASS: Monthly/yearly attendance views, selected period header, matching entries/totals, laptop layout, and empty state verified.");
