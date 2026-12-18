# Project SparkL — Record Journey Test Notes & Checklist (Task 3, Subtask 5)

## Scope & Simulated Records Tested (No Real Child Data)
- **`SIM-101` (`Student_A [SIM]`, `Centre 01 [SIM]`, `2026-27`, Admin Grade `Class 5`):** 2 recorded months (`June 2026`, `July 2026`), 3 subjects (`Kannada`, `English`, `Mathematics`) with `[Placeholder - Unconfirmed SparkL Term]` starting/periodic levels and blank ending levels (`null`), plus 5 saved observations.
- **`SIM-102` (`Student_B [SIM]`, `Centre 02 [SIM]`, `2025-26`, Admin Grade `Class 4`):** Distinct centre and year, 2 recorded months (`August 2025`, `November 2025`), completed `[Placeholder]` starting/periodic/ending levels across all 3 subjects, and 1 `Memory` observation.
- **`SIM-103` (`Student_C [SIM]`, `Centre 03 [SIM]`, `2026-27`, Admin Grade `Class 5`, Missing-Data Case):** Flagged `is_missing_data_case: true` with empty `August 2026` attendance (`[]`), missing `Mathematics` starting level (`null`), blank `English`/`Mathematics` periodic assessments (`[]`), pending endings (`null`), and 0 educator observations (`[]`).

## 1. Specific Label Checks (Subjects, Periods, Placeholders & Privacy)
| Label Group | Expected Label Verified in Data & UI | Records Checked | Result |
| :--- | :--- | :--- | :---: |
| **Subjects** | `Kannada`, `English`, and `Mathematics` displayed verbatim in Panel A (`#startEndPanel`) and Panel B (`#periodicPanel`) with no abbreviated or swapped subjects | `SIM-101`, `SIM-102`, `SIM-103` | Pass |
| **Assessment Periods** | `Starting Baseline (2026-27)` / `(2025-26)`, `Periodic Check 1 (2026-27)` / `(2025-26)`, `Periodic Check 2 (2026-27)`, and `Ending Assessment (2026-27)` / `(2025-26)` labelled with matching dates | `SIM-101`, `SIM-102`, `SIM-103` | Pass |
| **Unconfirmed Levels** | Every populated level shows `[Placeholder - Unconfirmed SparkL Term]` inside an amber `.badge-ph` pill so temporary terms are not shown as official SparkL tiers | `SIM-101`, `SIM-102`, `SIM-103` | Pass |
| **Grade vs. Skill Separation** | Header and directory show `Admin Grade (≠ Skill)` (`Class 5`, `Class 4`) separately from Kannada/English/Mathematics skill levels | `SIM-101`, `SIM-102`, `SIM-103` | Pass |
| **Missing-Data Flag** | Directory row displays red `Missing-Data Test Case` badge and record header repeats `missing_data_reason` | `SIM-103` | Pass |
| **Observation Labels** | All 6 areas (`General Development`, `Behaviour`, `Memory`, `Language Proficiency`, `Comprehension`, `Conceptual Understanding`) in `#obsCategory`; saved cards display `Area:`, `Student: <name> (<SIM-ID>)`, and `Date: <YYYY-MM-DD>` | `SIM-101`, `SIM-102`, `SIM-103` | Pass |

## 2. Specific Attendance-Total Checks (Raw Entries vs. Displayed Totals)
| Student & Period | Raw Sample Dates (`data/sample_records.json`) | Attended | Missed | Total | Displayed Rate | Matches? |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| `SIM-101` — June 2026 (Monthly) | `06-04` (A), `06-06` (A), `06-11` (A), `06-13` (M), `06-18` (A), `06-20` (A) | 5 | 1 | 6 | `83%` | Pass |
| `SIM-101` — July 2026 (Monthly) | `07-02` (A), `07-04` (A), `07-09` (A), `07-11` (A), `07-16` (M), `07-18` (A), `07-23` (A), `07-25` (A) | 7 | 1 | 8 | `88%` | Pass |
| `SIM-101` — `2026-27` (Yearly Total) | Sum of June 2026 (`6`) + July 2026 (`8`) | 12 | 2 | 14 | `86%` | Pass |
| `SIM-102` — August 2025 (Monthly) | `08-02` (A), `08-09` (A), `08-16` (M), `08-23` (A) | 3 | 1 | 4 | `75%` | Pass |
| `SIM-102` — November 2025 (Monthly) | `11-08` (A), `11-15` (M), `11-22` (M), `11-29` (A) | 2 | 2 | 4 | `50%` | Pass |
| `SIM-102` — `2025-26` (Yearly Total) | Sum of August 2025 (`4`) + November 2025 (`4`) | 5 | 3 | 8 | `63%` | Pass |
| `SIM-103` — July 2026 (Monthly) | `07-04` (A), `07-11` (M) | 1 | 1 | 2 | `50%` | Pass |
| `SIM-103` — August 2026 (Empty Month) | `attendance_dates: []` (0 entries) | 0 | 0 | 0 | `No Data` | Pass |
| `SIM-103` — `2026-27` (Yearly Total) | Sum of July 2026 (`2`) + August 2026 (`0`) | 1 | 1 | 2 | `50%` | Pass |

*(Legend: `A` = `Attended`, `M` = `Missed`; totals computed by `computeAttendanceTotals()`.)*

## 3. Specific Blank-Section Checks (Blank Data Must Not Look Like Real Results)
| Blank / Missing Field Checked | Source Value | Actual Displayed Output Verified | Looks Like a Real Result? |
| :--- | :--- | :--- | :---: |
| `SIM-103` — August 2026 Attendance | `attendance_dates: []` | `#attEmptyState`: `"No attendance recorded for August 2026 (2026-27) — Monthly."` + `"0 Attended, 0 Missed, 0 Total — this blank month is not treated as a real result."` + Rate = `No Data` + `Switch to a Recorded Month` button | No (Pass) |
| `SIM-103` — `Mathematics` Starting Level | `level: null`, `date: null` | Dashed gray `.badge-blank`: `Not Recorded (Blank — Not a Real Result)` + `Starting Baseline (2026-27) • Date Not Recorded` | No (Pass) |
| `SIM-103` — `English` & `Mathematics` Periodic Checks | `periodic_assessments: []` | Row shows `No periodic check recorded` and dashed gray `Not Recorded (Blank — Not a Real Result)` | No (Pass) |
| `SIM-101` & `SIM-103` — Ending Levels (all 3 subjects) | `level: null`, `date: null` | Dashed gray `Not Recorded (Blank — Not a Real Result)` + `Ending Assessment (2026-27) • Date Not Recorded` | No (Pass) |
| `SIM-103` — Educator Observations | `educator_observations: []` | `.empty-box`: `"No observations recorded yet. This blank section is not a completed result."` (`Saved Notes (0)`) | No (Pass) |

## 4. View-by-View Journey Checks (`student-directory/index.html`)
| Journey Step / View | `SIM-101` (`2026-27`, Full Active) | `SIM-102` (`2025-26`, Completed Prior Year) | `SIM-103` (`2026-27`, Missing-Data Case) |
| :--- | :--- | :--- | :--- |
| **Directory View (`#directoryView`)** | Lists `SIM-101`, `Centre 01 [SIM]`, `2026-27`, `Class 5`, opens journey on click | Lists `SIM-102`, `Centre 02 [SIM]`, `2025-26`, `Class 4`, opens journey on click | Lists `SIM-103` with red `Missing-Data Test Case` badge, `Centre 03 [SIM]`, `2026-27`, `Class 5` |
| **Record Header & Sticky Nav (`#journeyNav`)** | Shows `Student_A [SIM] (SIM-101)` and quick jumps (`← Back`, `1. Attendance`, `2. Levels & Assessments`, `3. Observations`, `4. Staff Confirmation`) | Shows `Student_B [SIM] (SIM-102)`; `← Back to Student List` returns cleanly to directory | Shows `Student_C [SIM] (SIM-103)` plus explicit `Missing-Data Case:` explanation line |
| **1. Attendance — Monthly View** | Switches `June 2026` (`5/1/6`, `83%`) ↔ `July 2026` (`7/1/8`, `88%`); updates `#selectedPeriodBanner` and tiles | Switches `August 2025` (`3/1/4`, `75%`) ↔ `November 2025` (`2/2/4`, `50%`); updates banner and tiles | `July 2026` shows `1/1/2` (`50%`); `August 2026` triggers `#attEmptyState` (`0/0/0`, `No Data`) and `Switch to a Recorded Month` jumps back to `July 2026` |
| **1. Attendance — Yearly View** | Hides month dropdown; displays table for June + July + Yearly Total row (`12/2/14`, `86%`) | Displays table for Aug + Nov + Yearly Total row (`5/3/8`, `63%`) | Displays table for July (`1/1/2`) + August (`0/0/0`, `No Data`) + Yearly Total row (`1/1/2`, `50%`) |
| **2A. Starting & Ending Levels (`#startEndPanel`)** | Starting levels show `[Placeholder]` badges (`2026-06-15`); Endings show `Not Recorded (Blank — Not a Real Result)` | Both Starting (`2025-06-19`) and Ending (`2026-03-21`) show `[Placeholder]` badges across all 3 subjects | Kannada & English start show `[Placeholder]`; Math start and all 3 endings show `Not Recorded (Blank — Not a Real Result)` |
| **2B. Periodic Assessments (`#periodicPanel`)** | Lists Kannada (`Periodic Check 1` & `2`), English (`Periodic Check 1`), Math (`Periodic Check 1`) with dates | Lists `Periodic Check 1 (2025-26)` (`2025-11-12`) for all 3 subjects | Kannada lists `Periodic Check 1 (2026-27)` (`2026-10-15`); English & Math list `No periodic check recorded` + blank badge |
| **3. Educator Observations (`#observationsSection`)** | Displays 5 seeded notes (`OBS-101-1` to `OBS-101-5`); saving a new `Memory` note (`2026-12-18`) increments count to `6` and renders under `SIM-101` only | Displays 1 seeded `Memory` note (`OBS-102-1`, `2025-11-20`) | Displays `Saved Notes (0)` and explicit blank-section notice; does **not** show `SIM-101`'s newly saved `Memory` note |
| **4. Staff Confirmation (`#assumptionsSection`)** | Displays all 4 open items from `dataset_meta.assumptions_needing_confirmation` | Same 4 items clearly visible | Same 4 items clearly visible |

## Confusing Display & Navigation Issues Found & Fixed
| Issue Found During Walkthrough | Fix Implemented in `student-directory/index.html` |
| :--- | :--- |
| Long scrolling between Attendance, Levels, Observations, and Assumptions inside one record | Added sticky `#journeyNav` quick-jump bar (`← Back to Student List`, `1. Attendance`, `2. Levels & Assessments`, `3. Observations`, `4. Staff Confirmation`) with `scroll-margin-top`. |
| Hard to tell at a glance which directory row tests missing information | Added a visible red `Missing-Data Test Case` badge on `SIM-103` in the directory table and an explicit missing-data notice inside its record header. |
| Empty month (`SIM-103` August 2026) left educators stuck with no guidance | Added `#attEmptyState` explaining `0 Attended, 0 Missed, 0 Total — not treated as a real result` plus a one-click `Switch to a Recorded Month` button (`#jumpToRecordedBtn`). |
| Blank subject levels (`null`) or empty periodic arrays could be mistaken for zero scores or real results | Updated `formatLevelBadge` and `buildPeriodicRowsHtml` to render dashed gray `Not Recorded (Blank — Not a Real Result)` badges. |
| `0/0` attendance rate risked showing `NaN%` or `0%` | Updated `computeAttendanceTotals` to return `"No Data"` whenever `total === 0`. |

## Assumptions Needing Confirmation from SparkL / Staff
1. Official SparkL skill tier names and progression rules (currently marked `[Placeholder - Unconfirmed SparkL Term]`).
2. Official baseline, periodic, and ending assessment period schedules and naming conventions.
3. Official monthly session frequency and attendance threshold rules per centre.
4. Detailed rubric prompts under each of the 6 educator observation categories.
