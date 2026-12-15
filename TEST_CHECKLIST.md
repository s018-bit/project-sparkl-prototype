# Project SparkL — Directory-to-Profile Journey QA Checklist (`PROJ/TS4912`)

Verified against `data/sample_records.json` (`SIM-101` to `SIM-106`) and `student-directory/index.html`.

| # | Journey Test Case | Input / Action | Expected & Verified Result | Status |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **Name Search** | Type `"Student_B"` in search box | Filters directory to `SIM-102` (`Student_B [SIM]`, Centre `C02`). | Pass |
| **2** | **UID Search** | Type `"SIM-104"` or `"sim 101"` | Matches `SIM-104` and `SIM-101` accurately regardless of case or hyphen spacing. | Pass |
| **3** | **No Results State** | Type `"SIM-999"` | Hides table, shows clear empty state (`No Matching Students Found for "SIM-999"`) and `Reset Search & Filters` button. | Pass |
| **4** | **Centre Filtering** | Select `C01` → click `Clear Centre` | Shows `SIM-101` & `SIM-103` (`2` students), then restores all `6` students when cleared. | Pass |
| **5** | **Combined Filter + Search** | Select `C01` + search `"SIM-103"` | Narrows cleanly to `SIM-103` without controls overriding one another; `C02` + `"SIM-101"` shows empty state. | Pass |
| **6** | **Open Right Profile** | Click row or `Open Profile →` on any result | Opens `#profileView` showing the exact selected `[SIM]` student's UID, Name, Active Centre, and Admin School Grade. | Pass |
| **7** | **Separate Academic Years** | Inspect `SIM-101`, `SIM-102`, `SIM-103` profiles | Renders separate year cards (`Academic Year: 2025-26` vs. `Academic Year: 2026-27`), preserves `SIM-102`'s `C01 -> C02` transfer, and notes missing `2025-26` records on `SIM-103`–`SIM-106`. | Pass |

## Issues Found & Fixed During Testing
1. **Flexible UID/Name Search (`normalizeSearch`):** Queries missing hyphens or containing extra spaces (such as `"sim 101"` or `"101"`) previously failed to match `"SIM-101"`; normalized matching now resolves them cleanly.
2. **Stale / Invalid Profile Hash Guard (`#hashErrorBanner`):** Navigating to an invalid hash (`#student=SIM-999`) previously returned silently; it now displays a visible error banner and keeps the directory accessible.
3. **Keyboard Row Activation Deduplication:** Pressing `Enter` or `Space` when focused directly on the inner `Open Profile →` button no longer triggers `openStudentProfile()` twice.

## Brief Note on Remaining Prototype Limitations
- **Static Read-Only Dataset:** All records are loaded from `data/sample_records.json` (with an inline offline fallback for direct `file://` opening); creating or editing student records in the browser is not yet persisted to a backend database.
- **Pending Official SparkL Curriculum Labels:** Subject skill tier codes (`SIM_L1`–`SIM_L3`) and checkpoint names remain simulated placeholders awaiting official SparkL documentation from project staff.
