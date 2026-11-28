# Fitness App — UI/UX Design Specification

Version 1.0 | 2026-11-28 | R1 | Phase 04.11 consolidation

Status: UI-001–085 approved in phase reviews; consolidated document approved 2026-11-28; Phase 04 closed with explicitly deferred proposal details. No implementation or acceptance testing completed.

## 1. Baseline and precedence

[SRS v1.1](SRS.md) (architecture-reconciled baseline), ARCHITECTURE v1.0, DECISIONS (ADR-001–126), DATA_MODEL v1.0 (DMD-001–022) govern scope and domain semantics. This document specifies presentation and interaction, not new release scope. Earlier approved domain contracts take precedence over inconsistent illustrative wireframes. R1 is account-free, local-first, offline after initialization; responsive parity is not synchronization. R1.1 optional cloud snapshots; R2 planning, detailed analytics and recoverable deletion; R3 synchronization; later expansion remains deferred.

## 2. Approved decision register and interaction specification

### 04.1 Information architecture

| ID | Decision | Implementation specification |
|---|---|---|
| UI-001 | Mobile navigation | Five labeled bottom tabs: Home, Workout, History, Stats, More; safe areas; temporarily hide for focused tasks/keyboard. |
| UI-002 | Desktop navigation | Sidebar, wider layouts, same destinations. |
| UI-003 | Startup | Home normally; recover unfinished workout on cold launch, preserve paused state; honor valid explicit deep links after initialization; foreground preserves screen; no mandatory onboarding. |
| UI-004 | Active navigation | Persistent return bar outside workout with name, status and elapsed time; no implicit pause/finish; Start becomes Return. |
| UI-005 | Entry points | One-tap empty workout; Walk/Cycling/Stretch shortcuts use same container; stretch picker; past logging from Workout and History; no forced classification. |
| UI-006 | Hierarchy | Shallow routes, contextual shortcuts, focused pickers, dedicated finish review and restore; safe Back behavior. |
| UI-007 | Status | Pending/saving/committed/failed distinct; offline normal; backup retention separate; retry/recovery for failures; noninterrupting update and backup notices. |

Hash routes: `#/`, `#/workout`, `#/workout/review`, `#/workout/past`, `#/history`, `#/history/:id`, `#/history/:id/edit`, `#/stats`, `#/stats/exercises`, `#/stats/exercises/:id`, `#/stats/records`, `#/stats/body-weight`, `#/more`, `#/more/exercises`, `#/more/exercises/new`, `#/more/exercises/:id`, `#/more/body-weight`, `#/more/settings`, `#/more/data`, `#/more/data/restore`, `#/more/about`. More contains library, body weight, settings, data and about. Stats progression reachable from workout, history and library. Invalid routes provide safe navigation; recovery takes priority over unsafe writes.

### 04.2 Workout experience

| ID | Decision | Implementation specification |
|---|---|---|
| UI-008 | Active layout | Single scrolling screen; independently expandable cards; new card opens; no automatic advance; persistent workout controls. |
| UI-009 | Set entry | Three configurable suggested sets; comparable historical prepopulation, blank first-time fields; additional set suggests preceding measurements; explicit validated completion; reopen completed set to edit; copy measurements only; missing history dash. |
| UI-010 | Classification | Working default; failure unrecorded; contextual set options, visible W/F indicators; warmup/working independent of failure yes/no/unknown. |
| UI-011 | Exercise management | Notes, previous performance, reorder via drag or move buttons, replace/remove with safeguards; preserve completed sets when switching unfinished work; no transfer of measurements to different exercise. |
| UI-012 | Timing | Elapsed minus explicit pauses; rest timer optional/off, suggested 90 seconds, configurable auto-start; countdown target distinct from actual rest; manual activity duration; reconstruct after suspension. |
| UI-013 | Adaptive cards | Applicable fields only; progressive disclosure of optional measurements; see measurement rules below. |
| UI-014 | Historical reference | Inline previous measurements and quick history sheet with three comparable completed sessions; link full progression. |
| UI-015 | Finalization | Dedicated review, applicable totals/notes/potential PRs, disclose unfinished records and empty sessions removed; continue or explicitly confirm; no empty completed workout; resolve saves; commit once; failure leaves unfinished. |

Resistance: weight/reps and applicable duration; bodyweight reps plus external load/assistance where applicable. Walking: duration/distance, optional elevation, steps, calories, exertion, environment. Cycling: duration/distance, optional resistance, calories, exertion. Stretching: duration or reps, sets, side, notes. Cardio requires positive duration or distance; stretching positive duration or reps. Completed resistance reps positive integer where applicable; weight nonnegative; applicable required duration positive. Do not invent unknown timestamps or values. Default units lb (resistance/body weight independent), mi (walking/cycling independent), ft elevation; individual overrides retained. Dumbbell per implement, barbell total including bar, cable displayed, plate-loaded added plates, weighted bodyweight external load, assisted assistance. Preserve historical context; missing bodyweight never blocks logging. No general resistance set notes in R1. Review does not stop timer; paused finish closes open pause. One unfinished live workout per database. Undo is a compensating command, not silent rollback of unrelated writes.

Interaction targets: one tap to start, return, open picker, complete valid suggested set, add set, expand card, pause, inspect previous performance; finish review plus confirmation. No mandatory rest tracking.

### 04.3 Exercise library

| ID | Decision | Implementation specification |
|---|---|---|
| UI-016 | Entry points | Shared library, distinct selection and management; workout Recent when available else All; management All alphabetical, Favorites/Custom. |
| UI-017 | Search/filter | Immediate case-insensitive partial name/alias search, normalized whitespace, exact name priority, query across library; AND across muscle/equipment/activity categories; clear filters/create on no match; no fuzzy search initially. |
| UI-018 | Selection | Immediate single selection; explicit batch mode; existing exercise offers return or intentional additional session; replacement single selection. |
| UI-019 | Discovery | Recent 20 distinct exercises derived from completed performance, most recent first; favorites manual/alphabetical, backed up. |
| UI-020 | Custom creation | Name/category/measurement type essential; optional metadata, valid conventions resolved; similar-name warning, no merge; Create or Create & add. |
| UI-021 | Details | Metadata, favorite, persistent personal notes distinct from session notes, progression and contextual add. |
| UI-022 | Definition management | Predefined view/favorite/notes; custom edit safeguards; delete only unreferenced custom; preserve snapshots; materially different type use separate definition; general archive/duplicate R2. |
| UI-023 | Initial catalog | Text-first curated 100–150 definitions, optional licensed bundled content; no external image dependency. |

### 04.4 Home

| ID | Decision | Implementation specification |
|---|---|---|
| UI-024 | Hierarchy | Action first, weekly overview, recent workouts, personal progress, data status; fixed R1 order. |
| UI-025 | Contextual states | First workout guidance, normal Start, active Return, paused explicit Resume; no mandatory setup; suppress new-workout shortcuts when unfinished. |
| UI-026 | Training overview | Monday-start current week: workouts, training time, working sets, resistance volume; seven-day activity indicator; completed historical workouts only; disclose partial coverage. |
| UI-027 | Recent workouts | Three latest completed, historical date, applicable duration/activity summary, detail link and View all. |
| UI-028 | Personal progress | Latest qualifying PR within 30 days if any; latest bodyweight/date and quick entry always available; neutral trend when sufficient. |
| UI-029 | Data status | Local commit, generated backup, retained backup, offline and failure distinct; overdue reminder below actions, suppressed during unfinished workout; failures visible. |
| UI-030 | Responsive dashboard | Shared components, wider columns and sidebar; no desktop-only features. |

### 04.5 History

| ID | Decision | Implementation specification |
|---|---|---|
| UI-031 | Browsing | Reverse chronology, month groups, completed mixed/standalone workouts, local start date, applicable summaries, incremental loading as needed. |
| UI-032 | Details | Read-only expandable historical snapshots, actual measurements, original units, notes and progression; no live controls. |
| UI-033 | Editing | Explicit temporary working copy, atomic validated save, unsaved-change warning; closing app may lose draft; edit known timing/measurements/order/notes/context explicitly; preserve IDs and audit metadata. |
| UI-034 | Retrospective | Required date, optional name; known start/end, manual duration or unknown; no live timer or fabricated timestamps; preceding comparable history only; explicit completion; may coexist with live workout. |
| UI-035 | Deletion | Permanent confirmation with affected records; no swipe delete; preserve independent definitions/bodyweight; no empty completed workout; R2 trash. |
| UI-036 | Consistency | Recompute summaries, records and suggestions after edits/deletes; correction not celebrated as new performance. |
| UI-037 | Save protection | Preserve draft where possible on failure; reject stale revisions/restore epoch; refresh and explicitly reapply; no automatic merge. |
| UI-038 | Responsive history | Sequential mobile, master-detail desktop where space permits. |

### 04.6 Analytics and personal records

The exact proposal text for UI-039–047 is not available in the retained conversation context. IDs and approval titles are confirmed; the specifications below are baseline-derived reconstruction, not verbatim approved defaults. Confirm any missing period presets, chart defaults and sufficiency thresholds before implementation.

| ID | Approved title | Baseline-derived implementation guidance |
|---|---|---|
| UI-039 | Analytics navigation | Stats overview, exercise progression, records, bodyweight trends; contextual links. |
| UI-040 | Analytics overview | Basic training frequency, volume and applicable totals; no advanced muscle/cardio reports in R1. |
| UI-041 | Reporting periods | Historical local dates, Monday weeks; explicit selected period; exact R1 presets require verification. |
| UI-042 | Exercise progression | Applicable comparable historical measurements; inspect source performance. |
| UI-043 | Analytical integrity | Completed eligible records, normalized units, historical context, no missing-as-zero or overlapping duration double count. |
| UI-044 | Personal records | Basic comparable working-set records; distinguish ties/improvements; recompute after correction; estimated 1RM pending validation. |
| UI-045 | Chart interaction | Tap/pointer/keyboard inspection, accessible equivalent data and units. |
| UI-046 | Analytical data sufficiency | Explicit empty/insufficient/partial states; no invented points or unsupported estimates. |
| UI-047 | Responsive analytics | Stacked mobile charts, wider desktop grids, same calculations. |

### 04.7 Body weight

Exact proposal text for UI-048–055 is likewise unavailable; approved titles confirmed, guidance reconstructed from baseline. Exact smoothing, reporting presets and quick-entry defaults require verification.

| ID | Approved title | Baseline-derived implementation guidance |
|---|---|---|
| UI-048 | Navigation | Home quick entry, More management, Stats trends. |
| UI-049 | Quick entry | Positive finite weight, date, optional known time/notes; independent unit preference; commit-confirmed feedback. |
| UI-050 | Measurement history | Chronological observations, multiple per day allowed, original values/units. |
| UI-051 | Analytics | Neutral measured-weight chart, no judgment or fabricated data. |
| UI-052 | Trend calculations | Reproducible and inspectable; exact aggregation/smoothing not reconstructed. |
| UI-053 | Units | Independent lb/kg preference, original units preserved, normalized calculation. |
| UI-054 | Historical exercise context | Most recent applicable observation at performance time, never known future; ambiguous same-day date-only selection or unknown; preserve snapshots. |
| UI-055 | Management | Edit/delete independent observations with confirmation; recompute trends, do not rewrite historical exercise snapshots. |

### 04.8 Settings, backup and recovery

| ID | Decision | Implementation specification |
|---|---|---|
| UI-056 | Organization | Separate routine settings, data management, about. |
| UI-057 | Preferences | Immediate committed changes; theme, independent units, default sets, rest preferences; no retroactive mutation or countdown restart. |
| UI-058 | Data dashboard | Record counts, access status, retention status, export/restore/recovery; origin estimate not exact database size. |
| UI-059 | Backup | Consistent versioned JSON snapshot, external saving and separate retention confirmation; use DATA_MODEL filename. Warn unencrypted private data. |
| UI-060 | Reminders | Default seven days; presets 1/3/7/14/30, disable, same-day dismissal; evaluate launch/foreground; age from retention or first personal data; noninterrupting. |
| UI-061 | Restore | Validate, preview replacement, retained safety backup or explicit inaccessible-data exception, type RESTORE, coordinate clients, atomic replacement and verification. |
| UI-062 | CSV | Individual analytical datasets, stable IDs, original units, missing blank, formula injection protection; not restorable; four files per DATA_MODEL. |
| UI-063 | Diagnostics | Access, persistence capability, origin estimate, offline readiness, versions, non-destructive integrity checks; no guarantee of durability. |
| UI-064 | Recovery | Retry, preserve readable data, label partial salvage, restore, technical details without personal data; block unsafe writes; no automatic reset. |
| UI-065 | Delete all | Explicit backup acknowledgement and irreversible warning, type DELETE ALL DATA; coordinated reset, retain/reseed predefined library, default preferences, external files unaffected. |
| UI-066 | Updates | Noninterrupting notice, defer intentional reload during unfinished workout; migration protection and recovery; closed-client activation cannot be guaranteed deferred. |

Backup filename `fitness-app-backup_YYYY-MM-DD_HHmmssZ.json`. CSV files: `workouts.csv`, `performance.csv`, `bodyweight.csv`, `exercises.csv`. Completed workouts/performance only; all bodyweight observations and definitions. Restore prevents writes between safety snapshot and replacement or repeats protection if changed; preserves destination database ID, imported IDs/revisions, advances restore epoch. Post-commit verification failure is a recovery incident, not rollback. Backup generation is not proof of external retention. Never commit personal exports to public GitHub.

### 04.9 Visual system and accessibility

| ID | Decision | Implementation specification |
|---|---|---|
| UI-067 | Identity | Minimal athletic utility, emerald accent, neutral surfaces, limited decoration. |
| UI-068 | Themes | Semantic CSS tokens, light/dark/system default, immediate change. |
| UI-069 | Typography | Native system sans, relative units, tabular numerals, numeric inputs 16px default minimum. |
| UI-070 | Foundations | 4px spacing scale, 16px mobile padding, 24–32 desktop, 12/16 card padding, 8/12/16 radii, 44px touch target, 48–52 primary action. |
| UI-071 | Components | Shared buttons, inputs, navigation, exercise cards/set rows, timers, metric cards, charts, feedback, dialogs/sheets and recovery panels; build incrementally. |
| UI-072 | Icons/status | Lucide, labels for ambiguity, no color-only meaning; offline neutral. |
| UI-073 | Accessibility | WCAG 2.2 AA target; normal text 4.5:1, large text and essential nontext 3:1, 200% resize, 320px reflow. |
| UI-074 | Interaction | Keyboard order, visible unobscured focus, dialog focus restore, non-drag alternatives, safe Enter behavior. |
| UI-075 | Motion | Immediate acknowledgement, commit-confirmed success; expansion 120–180ms, sheet ~200ms, reduced motion; no confetti or mandatory vibration. |
| UI-076 | Verification | Automated checks plus VoiceOver iPhone/macOS, Windows keyboard/Narrator, zoom, reduced motion, chart equivalents and physical touch testing. |

| Token | Light | Dark |
|---|---|---|
| background | #F5F6F8 | #101418 |
| surface | #FFFFFF | #1B222B |
| primary | #15803D | #4ADE80 |
| on-primary | #FFFFFF | #102018 |
| text | #17212B | #F1F5F9 |
| text-muted | #526071 | #A8B3C2 |
| border | #D6DCE3 | #364252 |
| control-border | #64748B | #64748B |
| success | #166534 | #86EFAC |
| warning | #92400E | #FBBF24 |
| danger | #B91C1C | #FCA5A5 |
| info | #1D4ED8 | #93C5FD |
| focus | #2563EB | #93C5FD |

Type scale 32/24/20/16/14/12px equivalents, headings 600, body 400; use rem. Decorative borders distinct from essential controls. Verify all actual color pairings. Timers must not announce every second. Use semantic names including exercise/set/measurement/unit and completion state. Shared components belong within approved `src/shared/` and feature structure; illustrative earlier directory trees do not supersede architecture.

### 04.10 Responsive design

| ID | Decision | Implementation specification |
|---|---|---|
| UI-077 | Breakpoints | Compact below 768px, medium 768–1023, expanded 1024–1439, wide 1440+; component adaptation independently. |
| UI-078 | Shell | Bottom tabs 64px plus inset; medium rail 72px; sidebar 224px; main max 1440px, forms ~720px, logging ~960px; preserve state. |
| UI-079 | Workout | Compact five-column set table, stacked fallback at constrained width/text scale; optional desktop context panel. |
| UI-080 | Viewport | Safe areas all sides, dynamic viewport, focused field visible, numeric/decimal keyboards, hide interfering tabs, preserve zoom. |
| UI-081 | Overlays | Mobile full-screen picker, sheets for filters/quick weight/history; desktop dialog/panel; complex review/restore dedicated pages. |
| UI-082 | Data visualization | Responsive grids/charts, equivalent tap/hover/keyboard inspection, contained scroll only for genuinely wide tables. |
| UI-083 | Cross-device | Equivalent touch/pointer/keyboard, no hover-only or swipe deletion, portrait/landscape. |
| UI-084 | State | Shared feature state, stable identity, no remount-driven loss, lifecycle recovery and stale-write protection. |
| UI-085 | Verification | Automated representative viewport tests plus installed iPhone physical validation. |

Viewport matrix: 320×568, 375×667, 390×844, 430×932, 844×390, 768×1024, 1024×768, 1280×800, 1440×900, 1920×1080. No unintended page horizontal scroll; all controls accessible with keyboard open and text scaled; preserve pending input across resize/rotation/theme changes. Browser emulation is insufficient for iOS lifecycle/file/keyboard tests.

## 3. Traceability and verification plan

Ranges cover applicable R1 portions only; no claim of passed tests. Individual requirement-to-test mapping belongs in TEST_MATRIX.md during implementation.

| UI decisions | SRS | Architecture / data model | Verification |
|---|---|---|---|
| 001–007, 024–030 | §6.6, §7.2, FR-129–135 | §§4,6,8; DMD lifecycle | startup, navigation, first use, paused/active, offline |
| 008–015 | FR-001–040, 087–105, §6.1/6.4 | §§5–6; DM §§3–6 | explicit completion, mixed activity, pause, failure, undo, finish |
| 016–023 | FR-041–060, §6.2 | DM §§3.2–3.3 | search, custom, favorites, snapshot, replacement |
| 031–038 | §6.1, §6.5 | DM §§3–7 | edit/delete, retrospective, stale draft, recomputation |
| 039–047 | FR-106–128, §6.5 | ADR-084–091; DM §7 | fixtures, ties, compatibility, coverage, chart access |
| 048–055 | §6.4, §6.5 | DM §§3.3–3.5,4 | unit conversion, multiple observations, snapshot preservation |
| 056–066 | §6.7–6.8, FR-136–152/161–164 | ADR-092–109; DM §§8–9 | backup round trip, invalid backup, rollback, stale epoch, CSV, recovery |
| 067–085 | §6.6, NFR-008, AT-13/18 | Architecture §§8,11 | contrast, focus, reflow, device parity, lifecycle |

Performance targets: cached launch ≤2s; navigation ≤300ms; search ≤200ms; local set save ≤100ms; analytics/history ≤1s; feedback ≤100ms. Benchmark protocol pending. Representative dataset: 2,000 workouts, 12,000 sessions, 50,000 sets, 1,000 definitions, 4,000 bodyweight observations. Release gate: installed iPhone offline cold launch, backup/restore, interrupted recovery, update/migration, representative performance and desktop parity. Test failure paths with synthetic data. No tests executed.

## 4. Reconciliation and open items

- Corrected Phase 04.8 illustrative filename and five CSV datasets to approved DATA_MODEL §8 contract (four datasets). No new data contract authorized.
- Paused Home action must explicitly resume, or Return must preserve paused state; navigation alone never resumes.
- Restore transaction failure and post-commit verification failure are distinct. Do not claim rollback after commit.
- UI-039–055 exact earlier proposal details unavailable; titles and approvals retained, baseline-derived guidance marked. Final review approved deferral on 2026-11-28. Recover original proposals or obtain explicit confirmation of unresolved defaults before implementing the affected features.
- Exact exercise taxonomy/catalog/license, measurement applicability, exertion scale, numeric precision/bounds, custom-definition edit rules, rest timer details, analytics eligibility/periods/trend formula, autosave debounce, undo scope, CSV header ordering, recovery salvage implementation and device behavior remain open. No new dependency selected.
- Wireframes are static illustrative examples, not executable application or complete accessibility evidence. No repository changes made.

## 5. Supporting wireframes

See [wireframe index](wireframes/README.md). Final review approved both reconciliation corrections and deferral of missing proposal details on 2026-11-28, without further comments. Implementation follows approved educational incremental approach; R0 repository/environment setup next.
