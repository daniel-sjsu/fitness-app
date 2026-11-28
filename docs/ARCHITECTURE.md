# Fitness App — System Architecture

**Version:** 1.0 · **Date:** 2026-11-28 · **Status:** Approved architectural baseline; implementation pending

**Repository:** `fitness-app` · **Destination:** `docs/ARCHITECTURE.md`

Companion documents: [SRS v1.1](SRS.md) (requirements) and [decision register](DECISIONS.md) (ADR-001–126). This document describes the integrated design, not an implemented or tested system. Detailed schemas, interfaces and configuration are deliberately deferred.

## 1. Goals, constraints and release boundaries

Build a private, mobile-first, installable fitness PWA for iPhone, with responsive Windows/macOS functionality. Favor simple logging and rich conventional analytics. Support spontaneous resistance/bodyweight workouts, walking, stationary cycling and stretching initially. Development proceeds through small, tested increments with an educational focus. No fixed deadlines, AI integration, advertising, external fitness imports or public distribution commitment. Target zero recurring cost; paid infrastructure requires approval.

| Release | Architectural scope |
|---|---|
| R0 | Tooling, repository, testing and deployment foundation; stable IDs and version metadata. |
| R1 | Local-only MVP: workouts, library, history, basic analytics, bodyweight, preferences, PWA, backup/restore and CSV. |
| R1.1 | Optional Supabase Auth and private versioned cloud backup/restore. No record synchronization. |
| R2 | Templates, goals, equipment/location profiles, expanded analytics, recoverable deletion. |
| R3 | Optional PostgreSQL synchronization, conflicts, deletion markers and cross-device continuation. |
| R4–R6 | Expansion and conventional advanced analytics; speculative social features only if approved. |

ADR-109 introduces R1.1 without expanding R1. Account-free use and manual backups remain permanent.

## 2. System context and deployment (ADR-001–004, 092–099, 123)

```mermaid
flowchart TD
  Git[Public GitHub repository] --> CI[GitHub Actions: verify and build]
  CI --> Pages[GitHub Pages HTTPS]
  Pages --> PWA[Installed PWA or browser]
  PWA --> Cache[Service worker / Cache Storage: application assets]
  PWA --> App[React application and domain services]
  App --> Repo[Repository interfaces and adapters]
  Repo --> DB[(IndexedDB via Dexie)]
  App --> Files[JSON backup / CSV export]
  Files -. R1.1 .-> Storage[Private Supabase Storage]
  App -. R1.1 .-> Auth[Supabase Auth]
  Repo -. R3 sync service .-> PG[(Supabase PostgreSQL)]
```

Arrows show conceptual runtime/build flows, not source-code dependency direction. GitHub Pages serves static files; Node.js is a development/build dependency, not a production server. Personal data never belongs in the public repository or application asset cache. IndexedDB is the operational source even after cloud integration. Each synchronized device holds a complete local structured-data copy; media may use a separate policy. Remote outages never prevent initialized local logging.

## 3. Technology baseline (ADR-012–022, 055, 058, 123–125)

| Responsibility | Selection |
|---|---|
| Language / UI / styling | Strict TypeScript, React, standard CSS |
| Build / tooling | Vite, Node.js LTS, npm and committed lockfile |
| Persistence | IndexedDB, Dexie.js, dexie-react-hooks |
| Routing / state | React Router hash routing; native React state and selective Context |
| Validation / charts / icons | Zod, Recharts, Lucide React |
| PWA | vite-plugin-pwa, Workbox, manifest and service worker |
| Quality | Vitest, React Testing Library, Playwright, ESLint, Prettier |
| Source / deployment | Git, GitHub, GitHub Actions, GitHub Pages |
| R1.1 cloud | Supabase Auth and private Storage |
| R3 cloud | Supabase PostgreSQL and RLS |

Use native Date/Intl initially. No dedicated state, form or DI framework initially. `fake-indexeddb` is a testing candidate, not an approved mandatory dependency. Verify exact versions, licensing, maintenance and compatibility at setup. Add dependencies only when justified.

## 4. Application architecture (ADR-005–011, 048–060, 076)

A modular monolith provides one deployable application with feature-oriented boundaries. Presentation owns React rendering and interaction; application services coordinate use cases; domain owns framework-independent rules and calculations; infrastructure implements persistence and external integrations. Application/domain code depends on explicit contracts at consequential boundaries rather than concrete storage implementations. Ordinary functions or constructors inject dependencies. Repository interfaces encapsulate queries and writes but must not prevent multi-store transactions. Reactive presentation hooks may use Dexie integration while domain logic remains independent.

| Feature | Responsibility |
|---|---|
| Workouts | Lifecycle, exercise sessions, set logging, timers, completion review |
| Exercises | Predefined/custom definitions, search, filters, favorites and recents |
| History | Browse, edit and delete recorded workouts using shared domain rules |
| Analytics | Compatible selection, normalization, metrics and chart data |
| Body weight | Independent observations and applicable historical references |
| Settings | Units, themes and preferences |
| Data management | JSON snapshots, restoration, CSV and recovery |

Five primary destinations: Home, Workout, History, Stats, More. Routes use hashes for static-host compatibility. Exact screen layouts and route names remain UI design work. Later modules are introduced only when needed.

## 5. Logical data architecture (ADR-023–047)

```mermaid
erDiagram
  WORKOUT ||--o{ EXERCISE_SESSION : contains
  EXERCISE_DEFINITION ||--o{ EXERCISE_SESSION : identifies
  EXERCISE_SESSION ||--o{ SET_RECORD : contains
```

Bodyweight observations and preferences are independent entities. Sessions may reference applicable historical bodyweight context. The diagram is logical; it does not establish physical stores or exact foreign-key fields. Candidate stores: workouts, exerciseDefinitions, exerciseSessions, sets, bodyWeightRecords, settings. Use separate core records with nested cohesive measurement attributes. Activity-specific measurement models distinguish applicable fields. Preserve exercise session identity even when the same definition occurs multiple times in a workout.

### Identity, integrity and history

- UUIDv4 for user-created entities; stable distributed identifiers for predefined definitions. Preserve IDs on edits, restore and sync; duplicates get new IDs.
- Enforce references and uniqueness in application/persistence logic; IndexedDB has no relational foreign-key enforcement. Delete workout children atomically; do not orphan historical exercise references.
- Maintain basic record revisions and distinct performance, creation and modification timestamps. Transactional revision checks protect critical writes; local revisions alone do not resolve distributed conflicts.
- Preserve original measurements, units, equipment/resistance conventions, implement/side context and historical bodyweight references. Definition edits must not silently reinterpret history. Exact snapshot/version mechanism remains open.
- Independent application, schema, record and backup format versions. Sequential tested migrations preserve data; incompatible clients must not write; no automatic reset or downgrade.

### Measurement and time semantics

Use native finite numbers, integer counts where applicable, explicit precision/rounding rules and canonical units for calculation (e.g. kg, metres, seconds). Preserve original values; unknown, zero and inapplicable are distinct. Barbell total includes bar; dumbbell per implement; cable/selectorized displayed load; plate-loaded added plates; weighted bodyweight additional load; assisted bodyweight assistance. Do not assume full body mass lifted or equivalence between machines and free weights. Bodyweight references use the most recent applicable observation at performance time when available; missing weight does not block logging.

Preserve known UTC instants, original time-zone context and historical local calendar dates. Retrospective date-only entry must not fabricate times. Persist start/pause/resume/end information; reconstruct elapsed time after suspension. Timer rendering does not require periodic database writes. Wall-clock anomalies and precise midnight behavior need design/testing.

### Query and transaction policy

Index established access patterns: workout date/status, session workout/definition references, set session references, bodyweight date and relevant library metadata. Compound indexes only when justified by fields and queries; substring search may initially run in memory. Keep transactions short; no network or user interaction inside write transactions. Benchmark before denormalizing. Recorded measurements are authoritative; derived analytics are calculated on demand initially. Any later cache requires invalidation on edits, deletes, restore and sync.

## 6. State, persistence and business workflows (ADR-048–083)

React state holds transient UI/form values; IndexedDB holds authoritative domain state. Use `useState` by default, `useReducer` for complex transient state, selective Context for shared preferences/dependencies, custom hooks for reactive queries. Avoid redundant derived state and global copies of database records. Queries distinguish loading, empty, success and failure. Commands distinguish pending, saving, committed and failed; never report persistence before transaction commitment.

### Workout lifecycle

```mermaid
stateDiagram-v2
  [*] --> Active: create and persist
  Active --> Paused: pause
  Paused --> Active: resume
  Active --> Completed: confirm finish
  Paused --> Completed: confirm finish
```

One unfinished live workout per local database. Logging/editing is permitted while paused; pause affects elapsed time. Backgrounding, navigation, suspension and closure do not implicitly pause or finish. Historical edits do not reopen completed workouts. Discard/delete is a separate destructive operation. Explicit completion distinguishes actual performance from planned or unfinished values. Warm-up/working purpose and failure are independent. Reordering preserves identity; replacement must not silently transfer completed performance. Prepopulate recent compatible completed measurements as editable incomplete suggestions; no history means no invented prescription.

### Save and completion workflow

Immediate persistence for consequential operations (creation, add/remove, explicit completion, pause/resume, finish, reorder and preferences); debounce appropriate editable measurements and notes. Temporary strings may be incomplete or invalid; they are distinct from valid persisted drafts and completed performance. Flush or resolve pending changes at relevant boundaries; cancel/supersede stale saves and use revision checks/transaction ordering. Do not rely on unload events. Show immediate interaction feedback but confirm consequential changes after commit. Preserve recoverable input and report failed writes; uncommitted input can be lost on force-close.

Finalization resolves pending writes, validates, presents an accurate review summary, permits edits and atomically transitions the existing workout once. Duplicate requests must not create duplicate completed workouts. Unfinished sets are not automatically completed. Undo is a targeted compensating operation; completed-data removal and permanent deletion require appropriate safeguards.

### Validation and startup

Presentation parses inputs; Zod validates runtime structure; domain rules enforce applicability and completion; persistence enforces relationships and transaction integrity. Distinguish hard constraints from advisory warnings. Avoid arbitrary physiological limits. Startup opens/migrates the database, loads preferences and checks unfinished workouts before readiness. Recover from persisted records, not serialized React state. Use error boundaries for rendering and explicit handling for async/event errors. Never automatically destroy a database on failure. Profile before introducing memoization, virtualization or dedicated form/state libraries.

## 7. Analytics (ADR-084–091)

Pipeline: eligible record selection → compatibility filtering → normalization → pure calculation → presentation. Reuse compatibility rules for history, suggestions, progression and records. Only applicable completed performance enters actual statistics; warm-ups excluded from working-set PRs. Keep independent PR categories and distinguish ties from improvements. Recompute after historical changes.

Resistance volume is the sum of applicable resistance × repetitions × implement/side multiplier. Separate working and warm-up totals; do not combine incompatible equipment/resistance conventions into misleading comparisons. Bodyweight and assisted performance require distinct interpretation. Estimated 1RM is not measured strength; Epley is a candidate pending formula and rep-range validation. No automatic prescriptions.

Distinguish workout count, active days, exercise frequency and elapsed training time. Exclude paused time and avoid overlapping-duration double counting. Use historical local dates and Monday weeks initially. Missing records do not establish inactivity. Cardio speed uses distance/positive duration; pace requires positive distance and duration; aggregate rates use corresponding totals rather than unweighted averages. Preserve equipment context and report incomplete coverage. Bodyweight observations remain independent, including multiple same-day entries; trends are derived. R1 basic metrics precede expanded R2 and advanced R5 analytics per SRS.

Maintain a metric catalog specifying formula, eligible sources, exclusions, units, coverage and limitations. Verify known fixtures, unit conversion, warm-up exclusions, edits/deletes, ties and representative performance. Exact formulas, tolerances, partial-week handling and metric allocation remain design work.

## 8. PWA and offline architecture (ADR-092–099)

Use manifest, installable icons, standalone display and coordinated Vite base path, hash routing and service-worker scope. Workbox precaches version-coordinated essential HTML, JS, CSS, icons and required chunks. Bundle essential library data and initialize IndexedDB. No mandatory external runtime assets for core functionality. Cache Storage is for application resources, not personal records. Offline readiness requires successful initialization, usable database and essential cached resources; installation alone is not readiness.

Offline operation is a reliability property, not a separate workflow. Core local features and exports remain usable without connectivity. Request persistent storage where supported; monitor capacity where practical and bound caches. Browser eviction, clearing data and device loss remain possible. Stable production origin matters: different paths on the same origin do not isolate storage automatically; localhost and different domains do. Isolate development data explicitly.

Notify users of updates; protect active and paused unfinished workouts from forced reload. Coordinate pending writes, open clients, service-worker activation and schema compatibility. Service workers may activate when all clients close; absolute deferral across closed clients is not guaranteed. Reconstruct interrupted workouts after updates. Retain compatible assets or provide recovery. No continuous background execution or exact background alarms assumed. Verify installed iPhone PWA, Safari and desktop browsers, including airplane-mode cold launch, suspension, force-close, update, offline export/restore and migration behavior.

## 9. Data integrity, backup and recovery (ADR-100–109)

Layered protection: validation → atomic writes/revision checks → autosave/recovery → independent backup → optional remote persistence. Cloud sync is not independent backup.

### JSON snapshots

Use a versioned logical format containing format identifier, backup format version, application/schema versions, export timestamp and all implemented persistent personal records, IDs, relationships, preferences, historical definitions/context and unfinished workouts. Exclude credentials, cached assets, temporary UI and reproducible analytics. Coordinate pending saves and use a consistent read transaction. Timestamp filenames and support storage outside browser (Files/iCloud Drive or computer). Optional in-app reminder defaults to seven days, disableable and non-interrupting. File generation is not proof of external retention.

### Restore

1. Read and parse without modifying existing data.
2. Validate format/version, schemas, domain semantics, unique IDs and relationships; transform supported older formats and revalidate.
3. Preview date/counts and replacement consequences. Require safety backup of readable existing data; explicit exception for inaccessible data. Browser cannot prove external retention, so require user confirmation.
4. Coordinate pending writes and other clients; protect unfinished workouts except explicitly confirmed recovery.
5. Replace relevant personal records in one atomic transaction with required integrity checks; failure rolls back.
6. Refresh application state and verify restored data.

R1 replacement only, not merge or selective restore. Reject unsupported newer formats. Backup migrations are independent of database migrations. Checksums are not required initially. Targeted integrity checks on writes/startup/migrations; deeper checks when suspected. Preserve readable data, distinguish partial salvage from valid backup, offer explicit recovery and reset only as last resort. Physical iPhone backup/restore is a release gate.

### CSV and deletion

CSV supports external analysis, not restoration. Candidate categories: workout summaries, detailed performance, bodyweight, exercise library. Include stable IDs, original units, dates and missing-value semantics; UTF-8, correct quoting and spreadsheet formula-injection safeguards. Exact columns and exporter dependency remain open. R1 permanent deletion with confirmation; R2 30-day recoverable deletion excluded from analytics; R3 tombstones as necessary to prevent resurrection. Clearing app caches is separate from deleting personal records.

## 10. Security and optional cloud (ADR-109–117)

### R1 security

HTTPS, safe rendering, runtime validation, minimal dependencies, no unnecessary personal information or sensitive diagnostic logs. Public source and synthetic fixtures are acceptable; never commit personal backups or privileged credentials. Frontend Vite variables are inspectable; public Supabase publishable keys are not secrets, service-role keys and OAuth secrets are. Use `.gitignore`, dependency and secret checks. Browser origin isolation is not encryption or protection from malicious same-origin scripts. Custom local PIN/biometrics/encryption deferred.

### R1.1 cloud backup

Supabase Auth provides optional email/password, recovery and Google authentication. Local-only operation remains available. Private Supabase Storage receives validated JSON snapshots over authenticated HTTPS. Trigger backup after workout completion, significant edits, periodically while open if changed, and manual request; retry failed uploads on subsequent available execution. Confirm remote success only after upload confirmation; never block logging. Retain multiple generations; seven is a candidate, not final. Consider daily/weekly retention to avoid rapid displacement. Distinguish source device/database instance histories; no silent overwrite across devices. Primary-device model, explicit recovery/transfer on other devices; not synchronization.

Server-enforced storage ownership policies must prevent unauthorized list/read/write/delete. Folder naming is not authorization. Test with separate accounts before sharing. Isolate local-only and account-associated databases; explicitly associate existing local data without loss, preview restore/association on devices with existing records, close access on sign-out, prevent cross-account uploads, preserve local records on session expiry and pause remote operations. Exact offline session policy and account deletion workflow require design. Private storage and HTTPS do not constitute end-to-end encryption. Verify free-tier limits, retention, email delivery, OAuth callbacks with hash routing, quotas, inactivity and provider policies before integration; no paid services without approval.

### R3 synchronization

PostgreSQL holds remote structured records; each device retains complete local structured data. Dedicated sync service exchanges incremental changes, not a replacement for repositories. Trigger on opening, foregrounding, reconnect, changes, workout completion and manual request when execution is available. Preserve pending changes on failure, merge independent records when safe, preserve incompatible versions for resolution, prevent resurrection via deletion markers. Cross-device continuation uses latest synchronized state; simultaneous editing not assumed safe. Enforce PostgreSQL RLS and test isolation. Distributed version ordering, queues, conflict UX, tombstone retention and protocol are deferred to R3. Independent backups remain available.

## 11. Engineering organization and QA (ADR-118–126)

Target structure (create only as needed):

```text
fitness-app/
  .github/workflows/
  docs/                    SRS, ARCHITECTURE, DECISIONS; later DATA_MODEL,
                           ROADMAP and TEST_MATRIX
  public/
  src/
    app/                   initialization, routing, providers
    features/              workouts, exercises, history, analytics,
                           body-weight, settings, data-management
    infrastructure/        database, files; later cloud adapters
    shared/                reusable components, units, types
  tests/                   cross-feature integration, E2E, fixtures
  README.md
  CHANGELOG.md
  package.json
  package-lock.json
  tsconfig.json
  vite.config.ts
  .gitignore
```

GitHub Flow: stable main, short-lived branches, pull requests, automated checks, Conventional Commits. No mandatory second reviewer or sprint deadlines. GitHub Issues group requirements into cohesive tasks with acceptance criteria. SemVer and Git tags identify software releases independently of roadmap, schema and backup versions. Standardize Node and npm across Windows/macOS/CI; VS Code is a suggested editor, not a requirement.

CI: locked install (`npm ci`), typecheck, lint, formatting check, automated tests, production build, E2E against build, deploy verified main to Pages. Failed mandatory checks prevent deployment. Significant releases require manual physical-device verification before release approval. Proposed scripts: dev, build, preview, typecheck, lint, format, test, test:e2e, check. Exact CI configuration and branch protection remain R0 work.

Testing: colocate unit/component tests; cross-feature integration and E2E in tests/. Use pure-function fixtures, component behavior, actual browser database transactions/migrations, production-build E2E and physical iPhone tests. Simulated IndexedDB may supplement but not replace real browser verification. Monitor coverage without arbitrary global thresholds. Maintain individual requirement-to-test traceability and actual results in TEST_MATRIX.md. SRS AT-01–28 are scenario-level starting points, not passed tests.

| Performance target | SRS threshold |
|---|---|
| Cached launch | ≤2 s |
| Navigation | ≤300 ms |
| Exercise search | ≤200 ms |
| Local set save | ≤100 ms |
| Analytics/history | ≤1 s |
| Interaction feedback | ≤100 ms |
| Sync | Non-blocking |

Representative ten-year dataset: 2,000 workouts, 12,000 exercise sessions, 50,000 sets, 1,000 definitions, 4,000 bodyweight observations. Define hardware, browser versions and measurement protocol before benchmarking. Accessibility: semantic labels, keyboard navigation, contrast, text scaling, reduced motion, touch targets and color-independent feedback. Verify responsive parity.

## 12. Risks, open design and next steps

| Risk | Mitigation / unresolved work |
|---|---|
| Browser data loss | Independent backups, tested restoration, R1.1 optional cloud; no durability guarantee. |
| iOS lifecycle and updates | Physical tests, timestamp recovery, controlled reload; platform behavior not yet verified. |
| Historical interpretation errors | Preserve context; finalize schema, compatibility and calculation fixtures. |
| Migration or restore failure | Atomic writes, version checks, safety copies, rollback tests. |
| Cloud authorization or cost | R1.1 provider verification and two-account security tests. |
| Distributed conflicts | Defer detailed protocol to R3; preserve IDs and revisions now. |

Next: detailed data model (fields, constraints, stores, indexes, transactions, historical context, backup schema); focused UI/UX design; R0 environment and repository setup; incremental implementation. Other open choices: exercise dataset/license, exact measurement eligibility and timer anomalies, empty-workout and unfinished-set retention, autosave debounce/clearing behavior, undo scope, CSV columns, update coordination, retention and session/account deletion, performance protocol, repository license and package versions. These are not silently finalized here.

Implementation follows objective → relevant concepts → small code increment → explanation → tests/debugging → review/commit. Update SRS and decisions explicitly when scope or architecture changes. No code, infrastructure, performance benchmarks or acceptance tests have been completed by this documentation.
