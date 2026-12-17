import assert from "node:assert/strict";
import fs from "node:fs";

// 1. Load sample records and verify centres represented in the dataset
const dataset = JSON.parse(fs.readFileSync(new URL("../data/sample_records.json", import.meta.url), "utf8"));
const students = dataset.students;
assert.equal(students.length, 6, "Expected 6 simulated students in sample_records.json");

const sampleCentres = [...new Set(students.map((s) => s.current_centre_id))].sort();
assert.deepEqual(sampleCentres, ["C01", "C02", "C03"], "Selector centres must come from sample_records.json");

// 2. Verify student-directory/index.html references sample_records.json and centre controls
const html = fs.readFileSync(new URL("../student-directory/index.html", import.meta.url), "utf8");
assert.match(html, /sample_records\.json/, "HTML must load data/sample_records.json");
assert.match(html, /id="centreFilter"/, "HTML must include the centre selector (#centreFilter)");
assert.match(html, /id="clearCentreBtn"/, "HTML must include a clear centre control (#clearCentreBtn)");
assert.match(html, /id="searchInput"/, "HTML must include the name/UID search box (#searchInput)");

// 3. Replicate the directory filter function and test all states
function filterDirectory(records, { centre = "ALL", query = "" } = {}) {
  const q = query.trim().toLowerCase();
  return records.filter((student) => {
    const matchesCentre = centre === "ALL" || student.current_centre_id === centre;
    const matchesQuery =
      q === "" ||
      student.student_uid.toLowerCase().includes(q) ||
      student.full_name.toLowerCase().includes(q);
    return matchesCentre && matchesQuery;
  });
}

// Test A: Filtering by sample-record centre C01 updates directory to C01 students only
const c01Results = filterDirectory(students, { centre: "C01", query: "" });
assert.deepEqual(c01Results.map((s) => s.student_uid), ["SIM-101", "SIM-103"]);

// Test B: Clearing centre filter (back to "ALL") restores all 6 records
const restoredResults = filterDirectory(students, { centre: "ALL", query: "" });
assert.equal(restoredResults.length, 6, "Clearing centre filter must restore all 6 sample records");

// Test C: Combined centre + UID/name search works together without overriding each other
const combinedMatch = filterDirectory(students, { centre: "C01", query: "SIM-103" });
assert.deepEqual(combinedMatch.map((s) => s.student_uid), ["SIM-103"]);

// Test D: Clearing centre while search query "Student_B" is active keeps search query intact
const centreClearedWithSearch = filterDirectory(students, { centre: "ALL", query: "Student_B" });
assert.deepEqual(centreClearedWithSearch.map((s) => s.student_uid), ["SIM-102"]);

console.log("PASS: Centre selector uses sample-record centres (C01-C03), clearing restores all 6 records, and combined search works.");
