# Project SparkL — Record Journey Test Checklist (Task 3, Subtask 5)

## Scope & Simulated Records Tested (Zero Real Child Data)
- **`SIM-101` (`Student_A [SIM]`, `Centre 01 [SIM]`, `2026-27`):** Full record across 2 recorded months (`June 2026`, `July 2026`), all 3 subjects (`Kannada`, `English`, `Mathematics`) with `[Placeholder]` starting/periodic levels and pending ending levels, plus 5 educator observations.
- **`SIM-102` (`Student_B [SIM]`, `Centre 02 [SIM]`, `2025-26`):** Distinct academic year and centre with completed ending levels, different attendance dates (`August 2025`, `November 2025`), and 1 `Memory` observation.
- **`SIM-103` (`Student_C [SIM]`, `Centre 03 [SIM]`, `2026-27`, Missing-Data Case):** Empty `August 2026` attendance (`[]`), missing `Mathematics` starting level (`null`), blank `English`/`Mathematics` periodic assessments (`[]`), pending endings (`null`), and zero educator observations (`[]`).

## Attendance Totals Verification (Sample Entries vs. Displayed Totals)
| Student & Period | Attended | Missed | Total | Rate |
| :--- | :---: | :---: | :---: | :---: |
| `SIM-101` — June 2026 (Monthly) | 5 | 1 | 6 | 83% |
| `SIM-101` — July 2026 (Monthly) | 7 | 1 | 8 | 88% |
| `SIM-101` — 2026-27 (Yearly Total) | 12 | 2 | 14 | 86% |
| `SIM-102` — August 2025 (Monthly) | 3 | 1 | 4 | 75% |
| `SIM-102` — November 2025 (Monthly) | 2 | 2 | 4 | 50% |
| `SIM-102` — 2025-26 (Yearly Total) | 5 | 3 | 8 | 63% |
| `SIM-103` — July 2026 (Monthly) | 1 | 1 | 2 | 50% |
| `SIM-103` — August 2026 (Empty Month) | 0 | 0 | 0 | No Data |
| `SIM-103` — 2026-27 (Yearly Total) | 1 | 1 | 2 | 50% |

## Journey Checks Completed (`student-directory/index.html`)
- Opened `SIM-101`, `SIM-102`, and `SIM-103` from the directory and walked through Attendance -> Learning Levels & Periodic Assessments -> Educator Observations -> Staff Confirmation Assumptions.
- Confirmed `Kannada`, `English`, and `Mathematics` and all assessment periods (`Starting Baseline`, `Periodic Check 1`, `Periodic Check 2`, `Ending Assessment`) are clearly labelled and separated into Panel A vs. Panel B.
- Confirmed blank sections (`SIM-103` August 2026 attendance, `Mathematics` starting level, `English`/`Mathematics` periodic checks, pending endings, zero observations) display explicit `Not Recorded (Blank — Not a Real Result)` or empty-state messages and do not appear as real scores.
- Confirmed saving a new observation on `SIM-101` attaches `student_id`, `date`, and `category`, displays immediately under `SIM-101`, and does not appear under `SIM-103`.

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
