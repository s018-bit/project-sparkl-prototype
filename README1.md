# Project SparkL — Student Directory & Multi-Year Profile Prototype (`PROJ/TS4908`)

Offline-ready HTML/CSS/JavaScript prototype built using labelled simulated records (`SIM-101` to `SIM-106`, zero real children's PII).

## Task 2, Subtask 4: Multi-Year Student Profile Verification
- **Directory-to-Profile Navigation**: Clicking any student row or **Open Profile →** button in `student-directory/index.html` opens that student's profile (`#profileView`) with a **← Back to Student Directory** button and responsive layout for mobile and desktop devices.
- **Chosen Personal Fields**: Displays `Student UID`, `Student Name [SIM]`, `Active Learning Centre`, and `School Grade (Admin Only)` strictly separated from SparkL subject skill levels.
- **Distinct Academic Year Grouping**:
  - `SIM-101` & `SIM-102`: Render separate cards for **Academic Year: 2025-26** and **Academic Year: 2026-27** (preserving `SIM-102`'s transfer from `C01` in `2025-26` to `C02` in `2026-27`).
  - `SIM-103` to `SIM-106`: Display **Academic Year: 2026-27** plus an explicit notice that no `2025-26` record exists (nothing invented).
- **Missing Checkpoint Handling**: Unrecorded checkpoints display `Not Recorded (Absent)` or `Pending` badges rather than zeros or guessed skill levels.
- **Automated Test (`node tests/multi-year-profile.test.mjs`)**: Verifies all 6 student profiles, personal fields, distinct year labels, and missing-data handling.
