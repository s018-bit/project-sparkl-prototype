# Project SparkL — Student Directory & Multi-Year Student Profile (`PROJ/TS4908`)

Offline-ready HTML/CSS/JavaScript prototype built with simulated records (`SIM-101` to `SIM-106`, zero real children's PII).

## Task 2, Subtask 4 Implementation Summary
1. **Directory-Result-to-Profile Flow (`openStudentProfile(uid)`)**:
   - Clicking or tapping any student row (`tr.clickable-row`) or **Open Profile →** button in `student-directory/index.html` transitions from `#directoryView` to `#profileView` (`#student=SIM-101`), with a **← Back to Student Directory** button (`#backToDirectoryBtn`).
2. **Chosen Personal Fields (`#personalFieldsGrid`)**:
   - Displays `Student UID`, `Student Name [SIM]`, `Active Learning Centre`, and `School Grade (Admin Only ≠ Skill Grade)` separately from SparkL skill levels.
3. **Academic Information Grouped & Labelled by Academic Year**:
   - Renders separate year cards (`Academic Year: 2025-26` and `Academic Year: 2026-27`) showing recorded centre (`SIM-102`: `C01` → `C02`), attendance totals, and `Starting`, `Periodic`, and `Ending` skill levels across `Kannada`, `English`, and `Mathematics`.
4. **Clear Missing-Information Handling (`#missingInfoCard` & `displayOrMissing()`)**:
   - Explicitly lists missing prior academic years (`SIM-103` to `SIM-106`: no `2025-26` record invented) and unrecorded checkpoints (`Not Recorded (Absent)`, `Pending`) rather than fabricating values.
5. **Responsive Layout for Team Devices**:
   - Adapts cleanly across shared team smartphones, tablets, and laptops using `@media (max-width: 680px)` mobile card stacking, `44px` minimum touch targets, and desktop multi-column grids.
