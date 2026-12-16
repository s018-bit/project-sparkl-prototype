import assert from "node:assert/strict";
import fs from "node:fs";

const dataset = JSON.parse(fs.readFileSync(new URL("../data/sample_records.json", import.meta.url), "utf8"));
const html = fs.readFileSync(new URL("../student-directory/index.html", import.meta.url), "utf8");

function summarizeEntries(entries) {
  const attended = entries.filter((e) => e.status === "Attended").length;
  const missed = entries.filter((e) => e.status === "Missed").length;
  return { attended, missed, total: attended + missed };
}

// 1. Verify monthly totals agree with sample attendance entries (SIM-101)
const sim101 = dataset.students.find((s) => s.fictional_student_id === "SIM-101");
const y2026 = sim101.academic_years.find((y) => y.year_id === "2026-27");
const june2026 = y2026.months.find((m) => m.month_id === "2026-06");
const july2026 = y2026.months.find((m) => m.month_id === "2026-07");

assert.deepEqual(summarizeEntries(june2026.attendance_dates), { attended: 5, missed: 1, total: 6 });
assert.deepEqual(summarizeEntries(july2026.attendance_dates), { attended: 7, missed: 1, total: 8 });

// 2. Verify yearly totals agree with the sum of all monthly entries in 2026-27 (17 attended, 2 missed, 19 total)
const yearlyEntries = y2026.months.flatMap((m) => m.attendance_dates);
assert.deepEqual(summarizeEntries(yearlyEntries), { attended: 17, missed: 2, total: 19 });

// 3. Verify empty-period case (SIM-103 August 2026 has 0 entries)
const sim103 = dataset.students.find((s) => s.fictional_student_id === "SIM-103");
const aug2026 = sim103.academic_years[0].months.find((m) => m.month_id === "2026-08");
assert.deepEqual(summarizeEntries(aug2026.attendance_dates), { attended: 0, missed: 0, total: 0 });

// 4. Verify laptop-readable layout, selected period header, matching entries caption, and empty state exist in HTML
assert.match(html, /class="laptop-container"/, "Laptop-readable container must exist");
assert.match(html, /max-width: 1120px/, "Laptop container width must fit typical laptop screens cleanly");
assert.match(html, /id="btnMonthlyView"/, "Monthly attendance view button must exist");
assert.match(html, /id="btnYearlyView"/, "Yearly attendance view button must exist");
assert.match(html, /id="selectedPeriodTitle"/, "Selected period title must exist");
assert.match(html, /id="matchingEntriesCaption"/, "Matching entries and totals caption must exist");
assert.match(html, /id="attendanceEmptyState"/, "Helpful empty state for zero entries must exist");

console.log("PASS: Laptop-readable monthly/yearly attendance views, selected period header, matching entries/totals, and empty state verified.");
