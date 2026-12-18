import assert from "node:assert/strict";
import fs from "node:fs";

const dataset = JSON.parse(fs.readFileSync(new URL("../data/sample_records.json", import.meta.url), "utf8"));
const html = fs.readFileSync(new URL("../student-directory/index.html", import.meta.url), "utf8");

const requiredCategories = [
  "General Development",
  "Behaviour",
  "Memory",
  "Language Proficiency",
  "Comprehension",
  "Conceptual Understanding"
];

// 1. Verify simulated sample data and all 6 required categories
assert.equal(dataset.dataset_meta.is_simulated, true);
assert.equal(dataset.dataset_meta.contains_real_child_data, false);
assert.deepEqual(dataset.dataset_meta.observation_categories, requiredCategories);

for (const student of dataset.students) {
  assert.match(student.fictional_student_id, /^SIM-\d+$/);
  assert.equal(student.contains_real_child_data, false);
  for (const obs of student.educator_observations) {
    assert.equal(obs.student_id, student.fictional_student_id);
    assert.match(obs.date, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(requiredCategories.includes(obs.category));
    assert.ok(obs.note.trim().length > 0);
  }
}

// 2. Verify plain-language form labels, area guide, and all 6 selectable categories
const plainLabels = [
  "Which student record is this note for?",
  "Which learning area is this note about?",
  "Day you noticed this",
  "What did you notice?",
  "Save Note to This Student",
  "Notes Saved for This Student",
  "Area guide:"
];
for (const label of plainLabels) {
  assert.ok(html.includes(label), `Missing plain-language label: ${label}`);
}
for (const cat of requiredCategories) {
  assert.ok(html.includes(`value="${cat}"`), `Missing category option: ${cat}`);
}

// 3. Extract the real save/read helpers from index.html and confirm a saved entry appears in the record
const startTag = "// [PURE_HELPERS_START]";
const endTag = "// [PURE_HELPERS_END]";
const startIdx = html.indexOf(startTag);
const endIdx = html.indexOf(endTag);
assert.ok(startIdx !== -1 && endIdx > startIdx, "Pure helper block must exist in index.html");

const helperSource = html.slice(startIdx + startTag.length, endIdx);
const loadHelpers = new Function(`${helperSource}
return { STORAGE_KEY, saveObservationEntry, getObservationsForStudent, buildObservationsListHtml };`);
const { saveObservationEntry, getObservationsForStudent, buildObservationsListHtml } = loadHelpers();

const mem = new Map();
const mockStorage = {
  getItem: (k) => (mem.has(k) ? mem.get(k) : null),
  setItem: (k, v) => mem.set(k, String(v))
};

const sim101 = dataset.students.find((s) => s.fictional_student_id === "SIM-101");
const beforeCount = getObservationsForStudent(mockStorage, dataset.students, "SIM-101").length;
const newEntry = saveObservationEntry(mockStorage, "SIM-101", {
  category: "Comprehension",
  date: "2026-12-18",
  note: "Explained the main idea of a short Kannada story in own words."
});

assert.ok(newEntry && newEntry.student_id === "SIM-101" && newEntry.is_simulated === true);

const afterSim101 = getObservationsForStudent(mockStorage, dataset.students, "SIM-101");
assert.equal(afterSim101.length, beforeCount + 1, "Saved entry must increase student record count by 1");
assert.ok(afterSim101.some((o) => o.observation_id === newEntry.observation_id), "Saved entry must appear when reading SIM-101 back");

const afterSim102 = getObservationsForStudent(mockStorage, dataset.students, "SIM-102");
assert.ok(!afterSim102.some((o) => o.observation_id === newEntry.observation_id), "Saved entry must not appear under SIM-102");

const renderedHtml = buildObservationsListHtml(afterSim101, sim101, "SIM-101");
assert.ok(renderedHtml.includes("Area: Comprehension"), "Rendered saved record must visibly show the chosen category");
assert.ok(renderedHtml.includes("Student: Student_A [SIM] (SIM-101)"), "Rendered saved record must visibly show the linked student");
assert.ok(renderedHtml.includes("Date: 2026-12-18"), "Rendered saved record must show the observation date");
assert.ok(renderedHtml.includes("Explained the main idea of a short Kannada story in own words."), "Rendered saved record must display the saved note");

console.log("PASS: Plain-language labels, all 6 areas, student link, and end-to-end save -> read-back -> render test verified.");
