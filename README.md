# Project SparkL — Safe Sample Record Structure (`PROJ/TS4914`)

Simulated, privacy-safe sample dataset (`data/sample_records.json`) built for **Task 3: Add attendance and learning records (`PROJ/TS4913`)** so all attendance, learning progress, and educator observation views work without real child data.

## Schema Highlights (`data/sample_records.json`)
- **Fictional Student Identifiers & Centre Labels**: Uses `SIM-101` to `SIM-103` (`Student_A [SIM]` to `Student_C [SIM]`) across `Centre 01 [SIM]` (`C01`), `Centre 02 [SIM]` (`C02`), and `Centre 03 [SIM]` (`C03`), keeping `school_grade_admin_only` separate from SparkL skill levels.
- **Attendance Dates & Monthly/Yearly Totals**: Stores individual dated sessions (`Attended` / `Missed`) grouped by `month_id` (`2025-07` through `2026-08`) and `year_id` (`2025-26` and `2026-27`), including a zero-session month (`2026-08` on `SIM-103`) to test empty states.
- **Kannada, English & Mathematics Levels & Assessment Periods**: Separates `starting_level`, `periodic_assessments` (with period labels, dates, and notes), and `ending_level` using clearly marked `[Placeholder]` labels (`SIM_L1 [Placeholder]`–`SIM_L3 [Placeholder]`) and explicit `Not Recorded` / `Pending [Not Yet Assessed]` markers.
- **Structured Educator Observations**: Covers all 6 categories named in the brief (**General Development**, **Behaviour**, **Memory**, **Language Proficiency**, **Comprehension**, and **Conceptual Understanding**) tied to dates and simulated student records.

## Items Flagged for Staff Confirmation (`dataset_meta.needs_confirmation_from_staff`)
1. Official SparkL subject skill tier names and progression criteria (currently marked as `[Placeholder]`).
2. Official SparkL baseline, periodic, and ending assessment period schedules and naming conventions.
3. Official monthly session frequency and attendance threshold rules across centres.
4. Sub-prompts or rubric guidelines within the 6 educator observation categories.
