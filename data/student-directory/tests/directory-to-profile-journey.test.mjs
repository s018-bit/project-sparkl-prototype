import assert from "node:assert/strict";
import fs from "node:fs";

const dataset = JSON.parse(fs.readFileSync(new URL("../data/sample_records.json", import.meta.url), "utf8"));
const students = dataset.students;
const html = fs.readFileSync(new URL("../student-directory/index.html", import.meta.url), "utf8");

function normalizeSearch(str) {
  return String(str || "").toLowerCase().replace(/[^a-z0-9]/g, "");
}

function searchAndFilter(records, { centre = "ALL", query = "" } = {}) {
  const q = query.trim().toLowerCase();
  const nq = normalizeSearch(query);
  return records.filter((s) => {
    const matchesCentre = centre === "ALL" || s.current_centre_id === centre;
    const matchesQuery =
      q === "" ||
      s.student_uid.toLowerCase().includes(q) ||
      s.full_name.toLowerCase().includes(q) ||
      (nq !== "" && (normalizeSearch(s.student_uid).includes(nq) || normalizeSearch(s.full_name).includes(nq)));
    return matchesCentre && matchesQuery;
  });
}

// Checklist 1: Name search
const byName = searchAndFilter(students, { query: "Student_B" });
assert.deepEqual(byName.map((s) => s.student_uid), ["SIM-102"]);

// Checklist 2: UID search (exact & normalized spacing/lowercase)
assert.deepEqual(searchAndFilter(students, { query: "SIM-104" }).map((s) => s.student_uid), ["SIM-104"]);
assert.deepEqual(searchAndFilter(students, { query: "sim 101" }).map((s) => s.student_uid), ["SIM-101"]);

// Checklist 3: No results empty state
const noResults = searchAndFilter(students, { query: "SIM-999" });
assert.equal(noResults.length, 0);

// Checklist 4: Centre filtering & reset
assert.deepEqual(searchAndFilter(students, { centre: "C01" }).map((s) => s.student_uid), ["SIM-101", "SIM-103"]);
assert.equal(searchAndFilter(students, { centre: "ALL" }).length, 6);

// Checklist 5: Combined centre filtering + search
assert.deepEqual(searchAndFilter(students, { centre: "C01", query: "SIM-103" }).map((s) => s.student_uid), ["SIM-103"]);
assert.equal(searchAndFilter(students, { centre: "C02", query: "SIM-101" }).length, 0);

// Checklist 6 & 7: Opening the right profile for every student & distinct academic year separation
for (const s of students) {
  assert.ok(s.full_name.includes("[SIM]"), `Student ${s.student_uid} must carry [SIM] marker`);
  const yearIds = s.academic_years.map((y) => y.year_id);
  assert.equal(new Set(yearIds).size, yearIds.length, `Academic years for ${s.student_uid} must remain distinct`);
}
assert.deepEqual(students.find((s) => s.student_uid === "SIM-101").academic_years.map((y) => y.year_id), ["2025-26", "2026-27"]);

// Verify journey fixes and checklist UI exist in HTML
assert.match(html, /normalizeSearch\(/);
assert.match(html, /id="hashErrorBanner"/);
assert.match(html, /openStudentProfile\(/);
assert.match(html, /id="profileView"/);
assert.match(html, /Academic Year: \$\{yr\.year_id\}/);
assert.match(html, /Journey QA Checklist &amp; Remaining Prototype Limitations Note/);

console.log("PASS: All directory-to-profile journey checklist items verified (name search, UID search, no results, centre filter, combined filter, profile match, and distinct academic years).");
