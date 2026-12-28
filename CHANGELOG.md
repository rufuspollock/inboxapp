## 0.2.3 (2026-10-22)

- Save captures explicitly with Save or ⌘Enter; drafts survive app switching and restarts.
- Edit entries from any day with Save/Cancel and a date picker for older journals.
- Keep drafts and edits intact when a disk write fails.

## [0.2.5](https://github.com/rufuspollock/inboxapp/compare/v0.2.4...v0.2.5) (2026-12-28)


### Features

* capture PDFs and other files as owned attachments ([#3](https://github.com/rufuspollock/inboxapp/issues/3)) ([b4d1763](https://github.com/rufuspollock/inboxapp/commit/b4d1763c535b8a780b9e9f46193de8f38678cdbd))
* convert clipboard HTML to Markdown and support Shift-paste for plain text ([e8af8c0](https://github.com/rufuspollock/inboxapp/commit/e8af8c0948bbfcfdca949fa947485db6ff14595a))

## [0.2.4](https://github.com/rufuspollock/inboxapp/compare/v0.2.3...v0.2.4) (2026-10-25)


### Features

* paste images with entry-owned attachments and previews ([c135029](https://github.com/rufuspollock/inboxapp/commit/c13502916ff53de1bd2ab4f304223dc199702cc8))
* publish reader changelog on website and use Dolt-only issue sync ([7ed78d1](https://github.com/rufuspollock/inboxapp/commit/7ed78d1ebe493655b163032c167a002876ab655a))
* store each entry separately with resumable journal migration ([433c1f7](https://github.com/rufuspollock/inboxapp/commit/433c1f75b6555a3bb9b48645113d1c48e809b9ae))

### 2026-01-13 ✨

- Copying items now outputs Markdown checkboxes (checked state preserved).
- Copy all adds a `### YYYY-MM-DD` heading and formats items as a checklist.
- Multi-paragraph items copy with proper list indentation and blank-line spacing.

### 2026-01-07 ✨

- ✨ Add checkbox-based task completion with hover-only delete controls; checked items persist as `- [x]` in daily Markdown files, and deletions are safely moved into a rolling `trash.md` for recovery.
- Add a bottom swim-lane day strip that surfaces recent days as tiny squares with count-based color intensity.
- Clicking a day square switches the Today drawer to that day while keeping the capture editor writing to today.
- Show “Today” label for the active day, show dates for past days, and include a Back to Today affordance.
- Empty days appear as gray squares with no count, and the strip stops once there are no earlier non-empty days.

### 2026-01-06

- Fix stale daily file writes when the app stays open past midnight; appends now always target today's file.
- Show newest Today items at the top of the list.
- Lock window scrolling and hide scrollbars by scrolling within the editor and Today panel.
- Tighten the Today list rows with compact spacing and subtle separators.

### 2026-01-02 — Simplify Interface

- Blank-on-focus capture surface with blur-to-commit flow and Markdown append-only storage per day.
- Collapsible Today drawer with muted list view and copy actions for single items or all.
- Reliable Cmd+V paste on macOS via native clipboard integration.
