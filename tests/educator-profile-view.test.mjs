import assert from "node:assert/strict";
import fs from "node:fs";

const dataset = JSON.parse(fs.readFileSync(new URL("../data/sample_records.json", import.meta.url), "utf8"));
const html = fs.readFileSync(new URL("../student-directory/index.html", import.meta.url), "utf8");

// 1. Verify simulated data flags & preserved Task 3 student records
assert.equal(dataset.dataset_meta.is_simulated, true);
assert.equal(dataset.dataset_meta.contains_real_child_data, false);
assert.equal(dataset.dataset_meta.contains_real_educator_data, false);
assert.equal(dataset.dataset_meta.sparkl_official_rubrics_specified, false);
assert.ok(dataset.students.length >= 3, "Existing student records must remain intact");
assert.ok(dataset.educators.length >= 3, "Must provide a small set of simulated educator profiles");

// 2. Verify all 5 brief monitoring fields are present, labelled [SIM], and contain no invented rankings/scores
const requiredKeys = [
  "attendance",
  "language_proficiency",
  "teaching_creativity",
  "quality_of_documentation",
  "achievement_of_learning_targets"
];
for (const edu of dataset.educators) {
  assert.match(edu.fictional_educator_id, /^EDU-SIM-\d+$/);
  assert.equal(edu.is_simulated, true);
  assert.equal(edu.contains_real_educator_data, false);
  assert.deepEqual(Object.keys(edu.monitoring_fields).sort(), [...requiredKeys].sort());
  for (const key of requiredKeys) {
    const val = edu.monitoring_fields[key];
    assert.ok(typeof val === "string" && val.includes("[SIM"), `${edu.fictional_educator_id}.${key} must clearly mark simulated data`);
    assert.ok(!/\b(rank|score|rating|grade)\s*[:#]?\s*\d/i.test(val), "Must not invent numeric scores or rankings");
  }
}

// 3. Run real pure rendering helpers from index.html to verify list -> profile flow & 5 visible field labels
const s = html.indexOf("// [PURE_HELPERS_START]") + "// [PURE_HELPERS_START]".length;
const e = html.indexOf("// [PURE_HELPERS_END]");
assert.ok(s > 0 && e > s, "Pure helper block must exist in index.html");
const load = new Function(`${html.slice(s, e)}
return { BRIEF_MONITORING_FIELDS, buildEducatorListHtml, buildEducatorDetailHtml };`);
const h = load();

const listHtml = h.buildEducatorListHtml(dataset.educators);
assert.ok(listHtml.includes("EDU-SIM-01") && listHtml.includes("EDU-SIM-04") && listHtml.includes("Open Profile"));
assert.ok(listHtml.includes("Simulated [SIM]"), "List view must show simulated badge");

const detailHtml = h.buildEducatorDetailHtml(dataset.educators[0]);
for (const label of ["Attendance", "Language proficiency", "Teaching creativity", "Quality of documentation", "Achievement of learning targets"]) {
  assert.ok(detailHtml.includes(label), `Profile detail view must clearly label: ${label}`);
}
assert.ok(detailHtml.includes("Simulated Value [SIM]"), "Profile detail view must mark simulated values");
assert.ok(detailHtml.includes("18 of 20 evening sessions recorded"), "Profile detail view must render simulated value");

// 4. Verify navigation, list view, detail view, and visual style tokens exist in HTML
for (const pat of [/id="prototypeNav"/, /id="studentDirectoryView"/, /id="educatorListView"/, /id="educatorDetailView"/, /id="backToListBtn"/, /--navy: #16324f/, /--teal: #1f6e7a/]) {
  assert.match(html, pat);
}

console.log("PASS: Educator list and selectable profile detail view with all 5 stated [SIM] monitoring fields verified (zero rankings/scores/real PII).");
