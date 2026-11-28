# Fitness App — Data Model

**Version:** 1.0 — Phase 03 approved design baseline; implementation pending  
**Date:** 2026-11-28  
**Repository destination:** `docs/DATA_MODEL.md`  
**Dependencies:** [SRS v1.1](SRS.md), [Architecture](ARCHITECTURE.md), [Decision register](DECISIONS.md)

## 1. Scope and conventions

R1 is an account-free, offline-first PWA using Dexie over IndexedDB. This document elaborates the approved architecture and DMD-001–022; it does not claim implementation or test completion. R1.1 adds optional cloud backup, R2 expands domain functionality, and R3 introduces synchronization. The SRS and accepted ADRs remain authoritative. Archive infrastructure in R1 protects references; general user-facing library archiving remains R2 per FR-058. No unused future-release stores are required.

Use strict TypeScript, Zod runtime schemas, application services and transactional repositories. Separate recorded facts from derived analytics. Use UUIDv4 for user-created identities and stable namespaced seed IDs for predefined exercises. IDs are immutable. All mutable domain records carry `createdAt`, `updatedAt` (UTC ISO instants) and integer `revision` (initially 1). Historical event timestamps are distinct from audit timestamps. Local dates use YYYY-MM-DD; time zones use IANA identifiers where known. Never fabricate unknown event times. Optional fields are omitted, not null or zero by default. Numbers must be finite; counts are integers. Field names below are implementation defaults, not a published API.

## 2. Logical relationships

```mermaid
erDiagram
    WORKOUT ||--o{ EXERCISE_SESSION : contains
    EXERCISE_DEFINITION ||--o{ EXERCISE_SESSION : identifies
    EXERCISE_SESSION ||--o{ PERFORMANCE_RECORD : contains
    BODY_WEIGHT_RECORD o|..o{ EXERCISE_SESSION : optional_provenance
    WORKOUT {
        string id PK
        string status
        string localDate
    }
    EXERCISE_DEFINITION {
        string id PK
        string source
        string measurementType
    }
    EXERCISE_SESSION {
        string id PK
        string workoutId FK
        string exerciseDefinitionId FK
        int position
    }
    PERFORMANCE_RECORD {
        string id PK
        string exerciseSessionId FK
        int position
    }
    BODY_WEIGHT_RECORD {
        string id PK
        string localDate
    }
```

The bodyweight link is provenance, not an enforced foreign key. Settings and appMetadata are independent stores. A standalone walk uses the same workout/session/performance structure as mixed workouts. Example: bench press (4 sets), pushdown (3 sets), cycling (1 effort) = one workout, three sessions, eight performance records. Nested measurement and snapshot objects are not separate stores.

## 3. Entity dictionary

Required unless marked `?`; common audit fields above apply to domain entities and settings. Operational metadata is separately managed.

### 3.1 workouts

| Field | Type / meaning |
|---|---|
| id | Stable UUID |
| name? | User-entered string |
| status | active, paused, completed |
| localDate | Historical workout date, default start date |
| timeZone? | Historical zone; unknown remains unknown |
| startedAt?, endedAt? | Actual UTC instants where known |
| pauseIntervals | Array of `{startedAt, endedAt?}`; empty when no recorded pauses |
| manualDurationSeconds? | Explicit retrospective duration, not fabricated timer data |
| notes? | Workout notes |

One unfinished live workout per database. Active/paused live workouts require a start instant; paused has exactly one open pause interval; active and completed have none. Pauses are ordered, non-overlapping and within known workout bounds. Finish while paused closes the interval at finish. Completed retrospective workouts may lack exact instants. Manual duration is an explicitly sourced alternative when timer duration is unavailable; do not add both. Duration = elapsed minus pauses when sufficient data exists. Backgrounding is not a pause. No periodic timer writes. Cross-midnight attribution defaults to start local date.

### 3.2 exerciseDefinitions

| Field | Type / meaning |
|---|---|
| id | Stable seed ID or UUID |
| source | predefined, custom |
| name | Nonblank string |
| aliases | String array, default empty |
| category | resistance, bodyweight, walking, stationary_cycling, stretching |
| measurementType | Applicable measurement discriminator (§4) |
| primaryMuscles, secondaryMuscles | Stable taxonomy ID arrays, empty if unspecified |
| equipmentIds | Equipment-type IDs, not R2 equipment instances |
| movementPattern?, mechanics?, direction?, laterality? | Optional movement metadata; compound/isolation, push/pull, unilateral/bilateral where applicable |
| instructions?, media? | Optional licensed bundled content/reference |
| resistanceConvention?, implementCount? | Applicable defaults (§4) |
| isFavorite, isArchived | Boolean, default false |
| personalNotes? | Persistent exercise notes, distinct from session notes |

Only name, category and measurement type are essential user-entered custom metadata; other values may be defaulted or omitted. Seed updates preserve IDs, favorites, personal notes and archive state. Never rewrite historical snapshots. Retain referenced retired definitions. Search name/aliases in memory; recent exercises derived from completed performance. Predefined metadata customization, variation families and equipment profiles are R2.

### 3.3 exerciseSessions

| Field | Type / meaning |
|---|---|
| id | UUID |
| workoutId | Required existing workout |
| exerciseDefinitionId | Required existing definition |
| position | Zero-based integer within workout |
| exerciseSnapshot | Historical name, category, measurement type, muscle IDs, equipment types, applicable resistance convention, implement count and side convention |
| bodyWeightContext? | `{sourceRecordId?, value, unit, localDate, measuredAt?}` copied from applicable observation |
| notes? | Session-specific notes |

Snapshot is captured when adding an exercise, not dynamically joined for historical interpretation. Resolve bodyweight using most recent applicable observation at performance time, never a known future observation. For retrospective date-only data, do not invent time ordering; ambiguous same-day observations require explicit selection or unknown context. Preserve snapshots after source edits/deletion; explicit historical correction is separate. If session performances span different applicable bodyweight contexts, preserve the applicable context on the individual record rather than silently replacing earlier context (implementation refinement; see §11). Missing bodyweight never blocks logging. Replacement of an exercise must not silently transfer performance; protect completed records with confirmation.

### 3.4 performanceRecords

| Field | Type / meaning |
|---|---|
| id | UUID |
| exerciseSessionId | Required existing session |
| position | Zero-based integer within session |
| measurements | Discriminated object (§4) |
| status | unfinished, completed |
| completedAt? | Actual completion instant if known; not retrospective entry time |
| purpose? | warmup, working; required for applicable completed resistance sets |
| failure? | Boolean; absent means unrecorded |
| restSeconds? | Optional measured/manual rest duration |
| resistanceOverride? | Applicable convention, implement count, side context |
| bodyWeightContext? | Applicable historical override where session context differs |
| notes? | Stretching notes in R1; general resistance set notes R2 |

Each resistance or stretching set is a separate record; cardio effort is a record, not necessarily called a set in UI. Planned/prepopulated measurements remain unfinished until explicit completion. A completed retrospective record can have no completion instant. Unfinished records may have missing required measurement values, but present values must be valid. Completion applies stricter schema and domain checks. No automatic completion. Finish previews and confirms removal of unfinished records and empty sessions; no empty completed workout (continue or discard). Historical edits preserve identity and trigger recalculation.

### 3.5 bodyWeightRecords

| Field | Type / meaning |
|---|---|
| id | UUID |
| weight | `{value, unit: lb or kg}`; positive finite |
| localDate | Measurement date |
| measuredAt? | Actual UTC instant when known |
| timeZone? | Historical zone |
| notes? | Optional notes |

Multiple observations per day; independent of workouts. Do not invent time for date-only retrospective observations. No measurement-condition fields. Editing/deleting observations does not rewrite historical context.

### 3.6 settings

Singleton `id: "preferences"`, audit fields, `theme` (system/light/dark, default system), `resistanceUnit` and `bodyWeightUnit` (lb default, kg alternative), `walkingDistanceUnit` and `cyclingDistanceUnit` (mi default, km alternative), `elevationUnit` (ft default, m alternative), `defaultSetCount` (3 initially, positive integer), `backupReminderEnabled` (true initially), `backupReminderDays` (7 initially, positive integer). Preference changes never rewrite recorded values. Additional implemented preferences may be added via compatible evolution.

### 3.7 appMetadata

Key/value records with typed key-specific schemas: `databaseId` (UUID), `initializationState`, `libraryVersion`, `lastBackupGeneratedAt?`, `lastBackupRetentionConfirmedAt?`, `restoreEpoch` (local generation token). Operational metadata is not portable personal data. Physical schema version is managed by Dexie. Reminder state must not imply that a generated file was retained externally. Restore epoch invalidates stale clients even when restored revisions match old revisions.

## 4. Measurements and validation

Illustrative TypeScript model for completed measurement payloads; unfinished variants retain the discriminator but permit absent required inputs. Runtime schemas must reject irrelevant fields and invalid category/type combinations. The following covers R1; roadmap types are not enabled simply because a type could represent them.

```typescript
type Weight = { value: number; unit: 'lb' | 'kg' };
type Distance = { value: number; unit: 'mi' | 'km' };
type Elevation = { value: number; unit: 'ft' | 'm' };
type Side = 'left' | 'right' | 'both';
type CardioBase = {
  durationSeconds?: number;
  distance?: Distance;
  calories?: { value: number; source: 'manual' };
  perceivedExertion?: { value: number; scale: string };
};
type Measurements =
  | { kind: 'weight_reps'; weight: Weight; reps: number }
  | { kind: 'reps_only'; reps: number }
  | { kind: 'added_weight_reps'; weight: Weight; reps: number }
  | { kind: 'assisted_weight_reps'; weight: Weight; reps: number }
  | { kind: 'duration'; durationSeconds: number }
  | { kind: 'weight_duration'; weight: Weight; durationSeconds: number }
  | ({ kind: 'walking'; elevationGain?: Elevation; steps?: number;
       environment?: 'indoor' | 'outdoor' } & CardioBase)
  | ({ kind: 'stationary_cycling'; resistanceLevel?: number } & CardioBase)
  | { kind: 'stretching'; durationSeconds?: number; reps?: number; side?: Side };
```

| Rule | Validation |
|---|---|
| Weight/distance/elevation | Finite nonnegative original value; bodyweight strictly positive |
| Reps | Positive integer for completed repetition-based sets |
| Steps | Nonnegative integer |
| Duration | Whole seconds; positive when required for completion |
| Rest | Nonnegative whole seconds |
| Calories | Nonnegative finite kcal, manual provenance |
| Resistance level | Finite nonnegative equipment-specific value; not comparable across machines by default |
| Exertion | Explicit scale and value within that scale; exact UI scale remains open |
| Walking/cycling | At least positive duration or positive distance for completion; optional other measurements may be zero |
| Stretching | Positive duration or positive repetitions for completion; side optional |
| Failure | Independent of warmup/working; true, false or absent |

Positive cardio/stretching completion thresholds and scale representation are implementation defaults requiring review (§11). Optional applicable duration on resistance sets can be supported alongside primary measurement type; do not force duration when not applicable. Roadmap combinations include distance-only, distance×duration, duration×resistance, duration×reps and completion-only; cardio variants already support applicable combinations. R2 adds RPE/RIR, resistance set notes, ROM, discomfort, band level and independent side measurements. R4 adds running, outdoor cycling, swimming (lap semantics to be defined). No custom measurement engine in R1.

### Resistance context

| Convention | Meaning |
|---|---|
| total_load | Barbell total including bar |
| per_implement | Each dumbbell/implement |
| displayed_load | Cable/selectorized display |
| added_plates | Total added plates |
| added_bodyweight_load | External load only |
| assistance | Assistance amount |
| bodyweight_only | No additional external load |

Implement count is a positive integer when known. Shared unilateral logging is default; do not infer repetitions per side or double-count without known convention. Preserve applicable performance overrides. Normalize on demand (1 lb = 0.45359237 kg; 1 mi = 1.609344 km; 1 ft = 0.3048 m). Use native numbers; round for presentation, not repeated storage conversion. Example: two 50 lb dumbbells × 10 reps each = 1000 lb-reps; barbell 50 lb × 10 = 500 lb-reps. Neither establishes equivalent strength. Do not assume full body mass is lifted. Assisted/bodyweight-only records are not conventional external-load volume. Unknown implement/side context limits coverage.

## 5. Physical schema

```typescript
db.version(1).stores({
  workouts: 'id, localDate, status, [status+localDate]',
  exerciseDefinitions: 'id, name, source, category, *primaryMuscles, *equipmentIds',
  exerciseSessions: 'id, workoutId, exerciseDefinitionId, [workoutId+position]',
  performanceRecords: 'id, exerciseSessionId, [exerciseSessionId+position]',
  bodyWeightRecords: 'id, localDate, measuredAt',
  settings: 'id',
  appMetadata: 'key'
});
```

Primary keys are unique. Secondary indexes are nonunique; compound position uniqueness and contiguous positions are application invariants. Do not index Boolean values directly. Optional missing timestamp keys are absent from that index; date-only observations remain accessible via localDate. Use status/date for completed history, status for recovery, workout/position for ordered sessions, definition ID for previous performance, session/position for ordered sets, multi-entry muscle/equipment indexes for filtering. Search aliases and secondary muscle involvement in memory initially. Use deterministic tie-breaking by stable ID where times/dates tie. Measure performance before adding indexes or caches.

## 6. Integrity, commands and concurrency

Validate structure with Zod, domain applicability/lifecycle with shared services, and cross-record integrity in repositories. Never write directly from presentation components. All positions are zero-based consecutive integers; reorder/delete renumbers atomically. R1 workout/session deletion cascades to children after appropriate confirmation. Referenced definitions are retained/archived; unreferenced custom definitions may be permanently removed; predefined definitions retained. Bodyweight deletion preserves copied context. R2 recoverable deletion (30 days) and R3 tombstones are deferred.

| Command | Transaction scope (stores) |
|---|---|
| Start/pause/resume | workouts |
| Add exercise | workouts, exerciseDefinitions, exerciseSessions, bodyWeightRecords |
| Add/edit/complete/reorder/delete performance | workouts, exerciseSessions, performanceRecords; bodyWeightRecords if resolving context |
| Reorder sessions | workouts, exerciseSessions |
| Remove/replace session | workouts, exerciseSessions, performanceRecords; definitions/bodyweight when adding replacement |
| Finish/delete workout | workouts, exerciseSessions, performanceRecords |
| Delete/archive definition | exerciseDefinitions, exerciseSessions |
| Edit bodyweight/settings | corresponding store |
| Restore | all affected stores |

Include appMetadata in mutating transactions where checking restore epoch; the scope table lists domain stores. Read current revisions and expected epoch, validate and write in the same transaction. Increment changed record revisions and relevant parent session/workout revisions for child modifications. Reject stale writes, refresh and allow explicit retry; no silent overwrite. Start checks for any active/paused workout in the same transaction as creation. Finish is idempotent: repeated finalization cannot create another workout. Resolve pending autosaves before consequential commands; no network or user interaction inside transactions. Save success only after commit. Reactive Dexie queries reflect committed changes. Keep transactions short. Undo uses explicit compensating commands, not hidden historical revision storage.

## 7. Derived data and analytical eligibility

Compute summaries, recents, personal records and progression from authoritative records on demand. Completed performance only; completed workouts for historical workout totals, current completed sets may appear in live summary. Warmups excluded from working-set records; report separately. Compatibility includes exercise identity, historical measurement type, equipment and resistance/side conventions. Missing values are unknown, not zero; disclose coverage. Recompute after edits/deletes. Avoid overlapping duration double-counting, divide-by-zero and incompatible aggregation. Use historical local dates and Monday-start weeks initially. Epley estimate remains candidate pending validation; measured singles distinct from estimates. No persisted analytics/PR stores in R1.

## 8. Backup, restoration and CSV

### 8.1 JSON logical snapshot

```json
{
  "format": "fitness-app-backup",
  "formatVersion": 1,
  "schemaVersion": 1,
  "appVersion": "1.0.0",
  "exportedAt": "2026-11-28T17:00:00.000Z",
  "sourceDatabaseId": "550e8400-e29b-41d4-a716-446655440000",
  "data": {
    "workouts": [], "exerciseDefinitions": [], "exerciseSessions": [],
    "performanceRecords": [], "bodyWeightRecords": [], "settings": {}
  }
}
```

Illustrative envelope, not a valid populated backup fixture: settings must contain a valid singleton. Include all personal records, predefined/custom definitions, snapshots, original values, preferences, IDs, revisions and unfinished workouts. Exclude credentials, tokens, caches, derived analytics, temporary UI and device operational state. Coordinate pending saves and read all included stores in one consistent read transaction. Human-readable uncompressed, unencrypted JSON; warn that it contains private data. Filename `fitness-app-backup_YYYY-MM-DD_HHmmssZ.json`. Retain independently outside browser storage; generation is not proof of retention. Seven-day optional noninterrupting reminder. Checksums not required initially.

### 8.2 Restore protocol

1. Parse without writing. Validate envelope and supported versions; transform supported older backup formats independently of physical migrations.
2. Validate every record, unique IDs, relationships, positions, lifecycle, timestamps and domain rules. Reject unsupported newer formats without modifying data.
3. Preview counts, source/date, replacement consequences and unfinished-workout implications.
4. Coordinate clients and pending saves; create safety backup of existing readable data and require confirmation of external retention. Prevent writes between safety snapshot and replacement, or revalidate and repeat protection if changed. Explicit exception for inaccessible data only after user confirmation.
5. Replace personal records in one transaction; preserve destination database ID, imported IDs/revisions and historical context. Validate before commit; advance restore epoch and reset appropriate operational state. Failure rolls back. Reconcile library version from imported definitions without overwriting historical context.
6. Refresh clients, invalidate stale edits, verify restored state and report actual result.

Replacement only, no merge/selective restore in R1. A post-commit verification failure is a recovery incident, not a claim that a committed transaction rolled back. Keep safety backup. Distinct database IDs preserve source histories in R1.1.

### 8.3 Analytical CSV contract

Export four UTF-8 datasets, consistent snake_case headers, ISO dates/instants, correct CSV quoting and formula-injection protection for user text. Blank unknown/inapplicable fields; use measurement type and applicability to interpret. Preserve original values/units, stable join IDs. Completed workouts/performance only; all bodyweight observations and definitions. Proposed minimum columns (exact final header ordering and exporter dependency remain open):

| File | Columns |
|---|---|
| workouts.csv | workout_id, local_date, time_zone, name, started_at, ended_at, duration_seconds, duration_source, exercise_count, completed_record_count, notes |
| performance.csv | performance_id, workout_id, exercise_session_id, exercise_definition_id, exercise_name, category, measurement_type, exercise_position, record_position, completed_at, purpose, failure, weight_value, weight_unit, reps, duration_seconds, rest_seconds, distance_value, distance_unit, elevation_value, elevation_unit, steps, calories_kcal, calories_source, exertion_value, exertion_scale, resistance_level, environment, side, resistance_convention, implement_count, equipment_ids, bodyweight_value, bodyweight_unit, session_notes, record_notes |
| bodyweight.csv | bodyweight_id, local_date, measured_at, time_zone, weight_value, weight_unit, notes |
| exercises.csv | exercise_definition_id, name, category, measurement_type, primary_muscles, secondary_muscles, equipment_ids, source, is_favorite, is_archived |

Serialize array columns consistently (proposed JSON text). Escape dangerous spreadsheet-leading characters in text including formula prefixes; do not alter numeric measurement semantics. Document text escaping. CSV is not restorable JSON and does not promise lossless representation of all fields.

## 9. Evolution and recovery

Independent application SemVer, integer Dexie schema version, per-record revision and integer backup format version. Sequential tested non-destructive upgrades; preserve IDs, units and historical meaning. New installs initialize latest schema. Block incompatible writes on newer database/older application. Coordinate version-change closure across clients; never automatically downgrade/reset. Failed transactional upgrades abort; expose recovery options. Seed version separate from schema. Stable deployment origin and explicit development isolation; paths alone do not isolate IndexedDB.

Routine checks on writes; startup checks compatibility, initialization, metadata and single unfinished workout; deep scans on suspected inconsistency, diagnostics, migrations/restores as appropriate. Scan structure, relationships, positions, timestamps and domain invariants. Preserve readable data; label partial salvage separately from validated backup. Reset only after explicit recovery decision. Request persistent storage where supported; no guarantee against eviction, device loss or corruption. Never commit personal backups or secrets to public GitHub.

R1.1: optional Supabase Auth/private versioned JSON snapshots; source database histories separate, primary-device model, isolated account databases, explicit association/restore, no merge. Seven generations candidate only; retention and offline session policy deferred. R2: templates/plans independent of actual records, goals, equipment/location profiles, advanced measurements, recoverable deletion. R3: PostgreSQL structured records/RLS, queues, distributed conflict handling, tombstones; local schema need not mirror SQL. No premature stores or paid infrastructure.

## 10. Verification and traceability

Design-level mapping, not evidence of passed tests. Requirement ranges refer to applicable portions only; future-release requirements are not implemented by this baseline.

| Area | SRS references | ADR references | Verification |
|---|---|---|---|
| Lifecycle and records | FR-001–040; §6.1 | 023–028, 063–070, 077–083 | Mixed/standalone, pause/recovery, retrospective, completion, reorder, deletion |
| Library/context | FR-041–060; §6.2 | 025–026, 039, 080–081 | Seed update, snapshot stability, archive, comparable history |
| Measurements | FR-087–105; §6.4 | 029, 036–041, 079–081 | Units, missing/zero, bodyweight deletion, equipment, invalid inputs |
| Analytics | FR-106–128; §6.5 | 084–091 | Known fixtures, corrections, ties, coverage, duration overlap |
| Storage/integrity | FR-136–152; §6.7; DR register | 031–035, 042–047, 073–075 | Transaction failure injection, stale revisions, two clients, migration fixtures |
| Backup/export/recovery | §6.7; FR-161–164 where applicable; DR register | 100–109 | Round trip, invalid/future backup, rollback, safety copy, stale restore epoch, CSV escaping |
| Offline/security | §6.7 and nonfunctional requirements | 092–099, 110–117 | Offline cold launch, suspension, update, storage failure, account isolation in later release |

Release gate: physical installed iPhone backup/restore, interrupted workout recovery, offline cold launch, migration/update and representative performance checks; desktop parity. Use synthetic fixtures only. Record actual acceptance results separately against SRS AT register. No tests executed during design.

## 11. Review notes and open implementation details

The following refinements were not individually voted on: restore epoch mechanism (implements approved stale-client invalidation), optional record-level bodyweight context for sessions spanning observations, positive cardio/stretching completion thresholds, date-only bodyweight ambiguity handling, settings/metadata key names, CSV array encoding and exact field names. Review these defaults before implementation. They do not authorize new release scope. Exact exertion scale, taxonomy IDs, rest timer UI, measurement applicability matrix and seed content/license, numeric UI bounds, CSV dependency/header ordering, migration fixtures and recovery interface remain implementation work. Resistance optional duration must be represented by applicable schema variants/extensions when implementing §4; the sample union is illustrative, not executable final schema. General library archiving is R2; R1 retention/archive state is an integrity mechanism. Cloud retention and distributed sync remain deferred. No implementation or physical-device verification has occurred.

## 12. Approved database design decisions

All approved without amendments on 2026-11-28. Changes require explicit review; do not silently rewrite accepted ADRs.

| ID | Decision | Section |
|---|---|---|
| DMD-001 | Unified performanceRecords store with activity-specific payloads | 2–4 |
| DMD-002 | Standalone activities use common workout container | 2 |
| DMD-003 | Historical exercise snapshot per session | 3.3 |
| DMD-004 | Historical bodyweight snapshot and provenance | 3.3–3.5 |
| DMD-005 | Explicit completion; discard unfinished records/empty sessions on confirmed finish | 3.4 |
| DMD-006 | Unified predefined/custom library, user preferences preserved | 3.2 |
| DMD-007 | Typed discriminated measurement objects | 4 |
| DMD-008 | Original values/units, normalize on demand | 4 |
| DMD-009 | Distinguish missing, zero, inapplicable and incomplete | 4 |
| DMD-010 | Pause intervals, historical dates, retrospective duration | 3.1 |
| DMD-011 | Explicit resistance conventions, implement counts and overrides | 4 |
| DMD-012 | Consecutive zero-based transactional positions | 6 |
| DMD-013 | Targeted secondary/compound/multi-entry indexes | 5 |
| DMD-014 | Application relationships, cascades and archiving | 6 |
| DMD-015 | Atomic command transactions | 6 |
| DMD-016 | Optimistic revision checks and parent propagation | 6 |
| DMD-017 | Sequential migrations and compatibility protection | 9 |
| DMD-018 | Versioned logical JSON backup | 8.1 |
| DMD-019 | Preserve record IDs and independent destination identity | 8.2 |
| DMD-020 | Four analytical CSV datasets | 8.3 |
| DMD-021 | Incremental schema extension | 9 |
| DMD-022 | Layered integrity checks and non-destructive recovery | 9 |
