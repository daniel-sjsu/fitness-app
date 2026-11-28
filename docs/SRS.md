# Fitness App — Software Requirements Specification

**Version:** 1.1 — architecture-reconciled baseline  
**Date:** 2026-11-28 (Pacific time)  
**Working repository:** `fitness-app`  
**Repository destination:** `docs/SRS.md`

## 1. Purpose and scope

Fitness App is a private, mobile-first, offline-capable fitness tracking progressive web application (PWA). It supports flexible resistance training, bodyweight exercises, intentional walking, stationary cycling and stretching initially, with broader activity support and increasingly sophisticated conventional analytics later. Initial use is individual; a small group may eventually use independent accounts. Public distribution is not a current objective. Development is educational, incremental and without fixed deadlines.

The application shall favor simple input and sophisticated output. It shall not require preplanned workouts, an account for local use, AI services, advertising, or paid infrastructure at the intended personal/small-group scale. External fitness data imports are out of scope for now. Social functionality is speculative, not a release commitment.

## 2. Users and usage context

The application supports flexible exercise selection based on equipment availability, variable set counts and resistance values, and optional rest timing. Goals include strength, endurance, cardiovascular health and aesthetics. Activities may occur in mixed sessions or independently. iPhone is the primary device; Windows and macOS are secondary, with functional parity. Development follows an educational, incremental approach.

## 3. Definitions and prioritization

- **Working set:** a set intended for training stimulus; failure is an independent attribute, not a mutually exclusive purpose.
- **Planned set:** proposed measurements, not evidence of completed performance.
- **Exercise variation:** distinct exercise definition within a family; histories remain distinct unless comparable aggregation is explicitly defined.
- **Equipment instance:** a particular machine or equipment configuration, optionally associated with a location.
- **Volume:** resistance × repetitions, accounting for weight convention and number of implements where known; not a universal measure of physiological workload.
- **RPE/RIR:** rating of perceived exertion/repetitions in reserve; optional effort measures.
- **Estimated 1RM:** mathematical estimate of one-repetition maximum, not a measured maximum.
- **Local-only:** data resides on the current device unless exported; no account required.
- **Synchronization:** exchange of changes between local databases and cloud; not an independent backup.
- **M/S/C/W:** Must (MVP), Should (planned subsequent release), Could (candidate), Won't (excluded for now). Release numbers indicate sequencing, not deadlines. Cross-cutting requirements apply from the first release where relevant. A requirement spanning releases is implemented only to the applicable scope in each release.

## 4. Business requirements

| ID | Requirement |
|---|---|
| BR-001 | Enable consistent, convenient fitness tracking. |
| BR-002 | Enable measurement of progression over time. |
| BR-003 | Support multiple fitness objectives rather than strength alone. |

## 5. Functional requirements register

The following register preserves the elicited FR identifiers. Each statement is normative within its assigned release; candidate features are not commitments. Detailed rules in sections 6–9 supplement the register.

| ID | Priority / release | Requirement |
|---|---|---|
| FR-001 | M1 | Support multiple activity categories, initially resistance, bodyweight, walking, stationary cycling and stretching. |
| FR-002 | M1 | Support structured and spontaneous workouts; no template required. |
| FR-003 | M1 | Log resistance and bodyweight exercises. |
| FR-004 | M1 | Distinguish warm-up and working sets. |
| FR-005 | M1 | Support repetition-based and duration-based measurements. |
| FR-006 | M1 | Record failure independently of set purpose. |
| FR-007 | M1 | Support mixed-activity workout sessions. |
| FR-008 | M1 | Support standalone activities. |
| FR-009 | M1 | Select exercises dynamically during a workout. |
| FR-010 | M1 | Allow different resistance values for each set. |
| FR-011 | M1 | Record body weight independently of workouts. |
| FR-012 | M1 | Provide descriptive statistics; expand in R2. |
| FR-013 | M1 | Manually log intentional walks. |
| FR-014 | M1 | Add exercises at any time during a workout. |
| FR-015 | M1 | Remove exercises; protect completed data with confirmation. |
| FR-016 | M1 | Reorder exercises. |
| FR-017 | M1 | Switch between unfinished exercises without losing entries. |
| FR-018 | M1 | Replace exercises without silently transferring performance. |
| FR-019 | M1 | Add or remove sets. |
| FR-020 | M1 | Edit completed sets. |
| FR-021 | M1 | Record exercise-specific session notes. |
| FR-022 | M1 | Record general workout notes. |
| FR-023 | M1 | Pause and resume workouts. |
| FR-024 | M1 | Support immediate set-by-set, exercise-by-exercise and retrospective logging. |
| FR-025 | M1 | Allow optional workout names, editable at any time. |
| FR-026 | M1 | Generate default sets, initially three. |
| FR-027 | M1 | Prepopulate measurements from comparable historical performance without marking sets complete. |
| FR-028 | M1 | Display previous comparable exercise performance. |
| FR-029 | M1 | Allow configuration of default set generation. |
| FR-030 | M1 | Provide a workout timer. |
| FR-031 | M1 | Provide optional rest timing. |
| FR-032 | M1 | Support timed exercises. |
| FR-033 | M1 | Support cardio timing. |
| FR-034 | M1 | Allow manual duration entry. |
| FR-035 | M1 | Support backdated workouts. |
| FR-036 | M1 | Edit historical workouts. |
| FR-037 | M1 | Delete historical workouts. |
| FR-038 | S2 | Duplicate historical workouts. |
| FR-039 | M1 | Save and resume unfinished workouts. |
| FR-040 | M1 | Log stationary cycling. |
| FR-041 | M1 | Provide a predefined exercise library. |
| FR-042 | M1 | Create custom exercises. |
| FR-043 | M1/S4 | Support exercise-specific measurement types; implement applicable initial types first. |
| FR-044 | S2 | Distinguish individual equipment instances. |
| FR-045 | S2 | Support optional workout locations. |
| FR-046 | S2 | Support equipment profiles. |
| FR-047 | M1 | Search exercises by name and aliases. |
| FR-048 | M1/S2 | Filter exercises by muscle, equipment and activity; location filtering follows profiles. |
| FR-049 | M1 | Show recent exercises, defaulting to recent after history exists. |
| FR-050 | M1 | Support favorite exercises. |
| FR-051 | S2 | Show frequently performed exercises. |
| FR-052 | S2 | Suggest exercise alternatives using metadata, not AI. |
| FR-053 | M1/S2 | Support exercise metadata defined in section 6; basic metadata first. |
| FR-054 | S2 | Group exercises into families and variations. |
| FR-055 | S2 | Maintain independent variation histories. |
| FR-056 | S2 | Allow personal modification of predefined exercise attributes. |
| FR-057 | S2 | Duplicate exercise definitions. |
| FR-058 | S2 | Archive exercise definitions without losing history. |
| FR-059 | S2 | Support independent left/right measurements. |
| FR-060 | S2 | Provide family-level statistics only where comparable. |
| FR-061 | S2 | Create workout templates from scratch. |
| FR-062 | S2 | Start workouts from templates. |
| FR-063 | S2 | Convert completed workouts to templates. |
| FR-064 | S2 | Edit and duplicate templates. |
| FR-065 | S2 | Explicitly save active workout changes back to templates; never do so automatically. |
| FR-066 | S2 | Support optional planned sets, rep ranges, weight, rest and effort targets. |
| FR-067 | S4 | Support recurring workout splits. |
| FR-068 | C4 | Support structured training programs. |
| FR-069 | S4 | Support fixed workout schedules. |
| FR-070 | S4 | Support rotating schedules. |
| FR-071 | S4 | Support weekly frequency targets. |
| FR-072 | S4 | Support manual calendar scheduling. |
| FR-073 | S2 | Define measurable fitness goals. |
| FR-074 | S2 | Calculate goal progress. |
| FR-075 | S4 | Support scheduled workout reminders. |
| FR-076 | S4 | Support weekly target reminders. |
| FR-077 | S4 | Support body weight reminders. |
| FR-078 | S2/S4 | Provide weekly progress summaries in-app; notification delivery later. |
| FR-079 | S2/S4 | Provide monthly progress summaries in-app; notification delivery later. |
| FR-080 | S2 | Retain planned and actual performance independently. |
| FR-081 | S2 | Support one-time goals. |
| FR-082 | S2 | Support recurring goals. |
| FR-083 | S2 | Support deadline-based goals. |
| FR-084 | S2 | Support maintenance goals. |
| FR-085 | S2 | Support cumulative goals. |
| FR-086 | S2 | Support relative improvement goals. |
| FR-087 | M1 | Record walking measurements defined in section 6. |
| FR-088 | M1 | Record stationary cycling measurements defined in section 6. |
| FR-089 | S4 | Record running measurements defined in section 6. |
| FR-090 | S4 | Record outdoor cycling measurements defined in section 6. |
| FR-091 | S4 | Record swimming measurements defined in section 6. |
| FR-092 | M1/S2/S4 | Calculate applicable derived cardio metrics when inputs exist. |
| FR-093 | M1/S2 | Support approved resistance measurements; advanced effort fields in R2. |
| FR-094 | S2 | Support optional RPE and RIR measurements, with preferred input configurable. |
| FR-095 | S2 | Support set-specific notes. |
| FR-096 | M1 | Support independent set purpose and failure classification. |
| FR-097 | M1 | Support simplified stretching and mobility logging. |
| FR-098 | M1 | Support multiple body weight measurements per day. |
| FR-099 | M1 | Support body weight timestamps and optional notes. |
| FR-100 | S2 | Support target body weight and target ranges. |
| FR-101 | M1 | Support independent measurement unit preferences. |
| FR-102 | M1 | Support measurement-specific unit overrides. |
| FR-103 | M1/S2 | Support equipment-specific weight entry conventions. |
| FR-104 | M1/S2 | Automatically capture applicable workout and exercise metadata. |
| FR-105 | M1 | Associate bodyweight exercises with applicable historical body weight measurements when available. |
| FR-106 | M1/S2 | Provide overall fitness analytics dashboard; basic metrics first. |
| FR-107 | M1/S2 | Provide exercise-specific performance analytics. |
| FR-108 | M1/S2 | Automatically detect applicable personal records. |
| FR-109 | M1/S2 | Maintain historical personal records. |
| FR-110 | S2 | Provide muscle group workload analytics. |
| FR-111 | S2 | Distinguish primary and secondary muscle involvement. |
| FR-112 | M1 | Provide chronological workout history. |
| FR-113 | S2 | Provide calendar-based workout history. |
| FR-114 | M1/S2 | Calculate training consistency statistics. |
| FR-115 | S2/S4 | Provide activity-specific cardiovascular analytics. |
| FR-116 | S2 | Support predefined and custom analytical date ranges. |
| FR-117 | S2 | Support previous-period comparisons. |
| FR-118 | S2 | Support multidimensional analytical filtering. |
| FR-119 | S5 | Provide diagnostic statistical analysis. |
| FR-120 | C5 | Provide statistical goal projections. |
| FR-121 | S5 | Provide rule-based progression recommendations. |
| FR-122 | C5 | Support adaptive rule-based recommendations. |
| FR-123 | M1/S2 | Provide analytical calculation explanations for implemented metrics. |
| FR-124 | S2/S4 | Generate analytical reports. |
| FR-125 | M1 | Support CSV exports. |
| FR-126 | M1 | Support JSON exports. |
| FR-127 | C4 | Support formatted PDF reports. |
| FR-128 | C4 | Support dashboard customization. |
| FR-129 | M1 | Support light, dark and system appearance modes. |
| FR-130 | S4 | Configure visible activity categories and optional features without deleting history. |
| FR-131 | M1/S1.1/S3 | Display local saving and synchronization status as applicable. |
| FR-132 | M1 | Copy previous set measurements without falsely marking completion. |
| FR-133 | M1 | Provide undo for applicable actions. |
| FR-134 | M1 | Provide a workout completion summary before final confirmation. |
| FR-135 | M1 | Distinguish completed sets from planned sets through explicit completion controls. |
| FR-136 | M1 | Support account-free local-only operation. |
| FR-137 | S1.1 | Support optional cloud-connected operation. |
| FR-138 | S1.1 | Migrate existing local data to an authenticated account. |
| FR-139 | S3 | Automatically synchronize pending changes when applicable. |
| FR-140 | S3 | Provide manual synchronization controls. |
| FR-141 | S3 | Detect conflicting record modifications. |
| FR-142 | S3 | Preserve conflicting record versions. |
| FR-143 | S3 | Provide manual conflict resolution when necessary. |
| FR-144 | S2 | Support recoverable record deletion. |
| FR-145 | S2 | Restore deleted records within 30 days. |
| FR-146 | M1/S2 | Support permanent record deletion, with confirmation and later trash purge. |
| FR-147 | M1 | Generate complete JSON application backups. |
| FR-148 | M1/S2 | Support filtered data exports; advanced filters follow analytics. |
| FR-149 | M1 | Restore application data from valid backups. |
| FR-150 | M1/S1.1/S3 | Display local storage and synchronization information as applicable. |
| FR-151 | S3 | Support cross-device continuation of synchronized workouts. |
| FR-152 | M1/S1.1/S3 | Support permanent deletion of personal application data, including cloud data when applicable. |
| FR-153 | S1.1 | Support email and password authentication. |
| FR-154 | S1.1 | Support password reset and account recovery. |
| FR-155 | S1.1 | Support optional Google authentication. |
| FR-156 | S1.1 | Support persistent authenticated sessions. |
| FR-157 | S1.1 | Support minimal user profiles. |
| FR-158 | S2 | Support configurable start-of-week preferences. |
| FR-159 | M1 | Notify users when application updates are available. |
| FR-160 | M1 | Display current application version. |
| FR-161 | M1 | Provide configurable in-app backup reminders, initially seven days, disableable and non-interrupting. |
| FR-162 | S1.1 | Provide optional automatic and manual private cloud JSON backups; retry failed uploads when execution is available. |
| FR-163 | S1.1 | Retain multiple backup generations, distinguish source database instances and support explicit remote restoration. |
| FR-164 | S1.1 | Report confirmed remote backup status and last successful upload; do not block local logging. |

## 6. Detailed functional rules

### 6.1 Workout lifecycle and logging (FR-001–040, FR-132–135)

Start empty initially; template and repeat-previous entry points follow in R2. An active workout may be named, paused, resumed, edited and recovered after interruption. Exercise order is editable; completed data is preserved when switching exercises. Removing completed performance requires confirmation or applicable undo. Replacement does not imply equivalent performance. Default sets are suggestions only; explicit completion distinguishes actual performance. A workout summary shows applicable duration, exercise count, working sets, repetitions, volume and records, with optional notes and review/edit before completion. Autosaving precedes final confirmation. Retrospective entry must not fabricate performance timestamps. Timers should reconstruct elapsed time after suspension where possible; background alarms are subject to iOS capabilities. Rest timing is optional. Unfinished-workout and inactivity reminders are excluded.

### 6.2 Exercise library (FR-041–060)

The hybrid library supports predefined and custom definitions. Metadata: name, aliases, activity category, primary muscles, secondary muscles, equipment type, movement pattern, compound/isolation, push/pull, unilateral/bilateral, instructions, images/diagrams, measurement type and persistent personal exercise notes. Difficulty is excluded. Only name, category and measurement type are proposed as essential custom metadata; other fields remain optional. Personal exercise notes differ from session notes. Search includes aliases; recent, favorite and frequent discovery, alternatives and optional location filtering are supported in assigned releases. Machine histories remain distinct where nominal loads are not comparable. Archiving must not erase historical records. Shared unilateral logging is the default; independent sides are optional when implemented.

Supported measurement combinations across the roadmap: weight × reps, reps only, added weight × reps, assisted weight × reps, duration, weight × duration, distance × duration, distance only, duration × resistance, duration × reps, completion only. Exercise-specific applicability controls input visibility. Media and library data must have appropriate licenses.

### 6.3 Planning and goals (FR-061–086)

Templates are independent of completed workouts; editing a workout never silently updates its template. Preserve the original plan snapshot for planned-versus-actual comparisons. Optional targets do not restrict actual logging. Fixed, rotating, weekly-target and manual scheduling may coexist; scheduling is optional. Goals may be one-time, recurring, deadline-based, maintenance, cumulative or relative improvement. Reminders for scheduled workouts, weekly targets, body weight and weekly/monthly summaries are individually configurable, proposed off by default. Denying notification permission must not restrict core functionality; summaries remain available in-app. Notification delivery feasibility is open.

### 6.4 Measurement matrix (FR-087–105)

| Activity | Approved measurements |
|---|---|
| Resistance/bodyweight | Applicable weight, reps, duration; optional failure, rest, RPE/RIR, set notes, full/partial range of motion, discomfort, resistance band level. Advanced fields follow R2; tempo is a candidate. |
| Walking | Duration, distance, elevation gain, steps, calories, perceived exertion, indoor/outdoor. |
| Stationary cycling | Duration, distance, resistance level, calories, perceived exertion. |
| Running | Duration, distance, elevation gain, calories, perceived exertion, indoor/outdoor. |
| Outdoor cycling | Duration, distance, elevation gain, calories, perceived exertion. |
| Swimming | Duration, distance, lap count, pool length, stroke type, calories, perceived exertion. |
| Stretching | Exercise, duration, repetitions, sets, side, optional notes. No detailed joint-angle or intensity tracking initially. |
| Body weight | Weight, date, time, optional notes; multiple daily entries supported; no dedicated measurement-condition fields. |

Cardio requires duration or distance; swimming may instead use sufficient pool length and lap information. Define lap semantics explicitly before implementation. All other applicable cardio fields are optional. Manual heart rate, cadence, power and stroke count are not required. Derive speed, pace, walking step length/cadence, swimming distance and pace, calorie rate, elevation per distance and cumulative totals when sufficient valid inputs exist. Calories are manually entered initially; estimates later must be labeled and source retained. Missing values are unknown, not zero. Do not divide by zero or imply complete coverage when inputs are missing.

| Measurement | Default | Alternative |
|---|---|---|
| Resistance and body weight (independent preferences) | lb | kg |
| Walking/running and cycling (independent preferences) | mi | km |
| Swimming | m | yd |
| Elevation | ft | m |
| Temperature if introduced | °F | °C |

Preferences are editable at any time; individual records may override defaults. Preserve original values and units and normalize for calculations without rewriting history.

| Equipment | Entry convention |
|---|---|
| Dumbbell | Per dumbbell |
| Barbell | Total including bar |
| Cable/selectorized | Displayed resistance |
| Plate-loaded | Total added plate weight |
| Bodyweight | Most recent applicable body weight at performance time, if available |
| Weighted bodyweight | Additional external weight |
| Assisted bodyweight | Assistance weight |

Account for number of implements and side conventions in volume. Do not equate machine and free-weight loads or assume all body mass is lifted. Preserve historical body weight references; missing body weight must not block logging. Capture date, start/end, pause/resume, exercise/set order, completion timestamps where known, creation/modification timestamps, timezone, plan and substitutions as applicable. Advanced techniques (cool-down, drop sets, AMRAP, rest-pause, supersets, circuits) and custom measurements are candidates, not committed.

### 6.5 Analytics (FR-106–128)

Dashboard: workouts, training time, resistance volume, records, cardio distance, average workouts/week, frequency and activity distribution. Avoid double-counting overlapping durations. Exercise statistics: maximum weight, maximum reps, average working weight, total reps, total volume, sets, estimated 1RM, maximum duration, frequency, days since last performed, RPE/RIR trends, left/right comparison, equipment-specific progression, relative strength. Show only applicable metrics. Personal records include weight, reps at a weight, estimated 1RM, session volume, duration, distance, pace and speed where comparable; exclude warm-ups from working-set records. Recompute records when source data is corrected or deleted.

Muscle analytics separately count primary and secondary involvement; counts may overlap and are not additive. Report frequency, recency, variety and workload; fractional attribution is a candidate. History includes chronological and calendar views; consistency includes active/rest days, average duration, gaps, weekly adherence and consecutive weeks meeting targets rather than mandatory daily streaks. Cardio analytics include totals, speed/pace, recorded calories, elevation, steps, resistance, pool lengths and exertion where applicable; distinguish equipment/settings. Filters: 7/30/90 days, year, all time, custom ranges, calendar periods, previous-period comparison, exercise/activity/muscle/equipment/location. Reports: workout, weekly, monthly, exercise, muscle, goal and annual. CSV and JSON precede PDF.

All calculations shall be conventional, reproducible and inspectable (formula, source data, limitations). Estimated 1RM may use Epley, subject to formula validation and appropriate rep ranges; measured single reps must not be mislabeled. Diagnostic trends, plateau detection, statistical projections and configurable progression rules follow later. Recommendations are optional and user-controlled, not automatic prescription. No AI integration.

### 6.6 Interface (FR-129–135)

Five destinations: Home (overview/goals), Workout (start/resume/log), History (chronology/calendar), Stats (analytics/reports), More (library/templates/body weight/settings/data). Expandable exercise sections, inline numeric fields, historical references, completion checkboxes, quick search, copy previous set, undo, large touch targets and progressive disclosure. Light/dark/system themes, system default. Desktop offers the same implemented functions with responsive layouts. Dashboard customization and hiding unused features follow later; hiding never deletes data. Saving/sync status is unobtrusive; offline is normal, not an error.

### 6.7 Storage, backup and synchronization (FR-136–152, FR-161–164)

Local IndexedDB is the operational data source. Core features work offline after initialization, including library, history, analytics, preferences and exports. Cloud account optional. Local-to-account migration must preserve existing data. Each device maintains its own database; cloud synchronization is eventual, not continuous. Sync on opening, foregrounding, connection restoration, changes, workout completion and manual request when execution is available. Failed sync retains pending changes and retries; never block logging. Merge independent records; preserve incompatible versions and request resolution rather than silently inventing combined measurements. Cross-device continuation uses the latest synchronized state; simultaneous editing is discouraged, not assumed safe.

MVP backup/restore is a release gate before real use. Use atomic transactions for related writes; validate backup schema and content before modifying data, and ensure failed restoration leaves existing data intact. JSON backup includes workouts, definitions, templates, goals, preferences and other implemented personal records; CSV supports external analysis. Exported files should be kept outside browser storage, e.g. iCloud Drive or computer. Browser eviction, clearing storage or device loss can destroy unbacked local data. Request persistent storage where supported but do not promise it. Provide an optional in-app backup reminder with a seven-day default, disableable and never interrupting an unfinished workout. Distinguish file generation from confirmed external retention. R1 restoration replaces personal data after validation, preview and confirmation; require a safety backup of readable existing data, with an explicit exception for inaccessible data. Coordinate pending writes and open clients. Restore atomically; reject unsupported formats without modification. CSV is not a restoration format. R1.1 adds optional private versioned cloud snapshots using the same JSON format, automatic triggers after workout completion and significant edits, retry on launch, and manual backup. Retain multiple generations and separate source histories; no multi-device merge until R3. Confirm uploads before reporting success. Exact retention remains open. Cloud sync is not a substitute for independent backups. R2 recently deleted records are excluded from analytics, restorable for 30 days and permanently deletable earlier; minimal deletion markers may persist to prevent resurrection. Full revision history is a candidate; basic version metadata initially. External imports excluded; importing own backups is required, own CSV reimport is a possible early expansion pending design.

### 6.8 Accounts and updates (FR-153–160)

From R1.1, cloud users register within Fitness App, not with Supabase as developers. Email/password and Google sign-in are alternatives; password reset supported. Minimal profile: optional display name, email, units, timezone, theme, week start (proposed Monday default), sync preference. Avoid age, gender, height, birthdate and photos absent a demonstrated need. Local access remains available offline for previously initialized users, with account isolation. No public profiles or social sharing initially. Updates are announced, never forced during active workouts; schema migrations preserve data and failed migrations provide recovery. Show version in settings.

## 7. Data, usability and non-functional requirements

### 7.1 Data requirements

| ID | Requirement |
|---|---|
| DR-001 | Support multiple primary and secondary muscles per exercise. |
| DR-002 | Support exercise aliases. |
| DR-003 | Maintain activity classifications. |
| DR-004 | Distinguish persistent exercise notes from session notes. |
| DR-005 | Keep templates independent of completed workouts. |
| DR-006 | Preserve original plan snapshots. |
| DR-007 | Support activity-specific measurement schemas. |
| DR-008 | Distinguish missing measurements from zero. |
| DR-009 | Preserve calorie data provenance. |
| DR-010 | Preserve original measurement values and units. |
| DR-011 | Normalize applicable values for calculations. |
| DR-012 | Distinguish performance, creation and modification timestamps. |
| DR-013 | Preserve historical measurements when preferences change. |
| DR-014 | Preserve historical body weight references. |
| DR-015 | Account for equipment and measurement compatibility in analytics. |
| DR-016 | Hiding functionality shall not modify or delete history. |
| DR-017 | Maintain independent local databases on each device. |
| DR-018 | Preserve synchronization version metadata. |
| DR-019 | Maintain deletion markers where necessary to prevent resurrection. |
| DR-020 | Version backup formats. |
| DR-021 | Validate backup contents before restoration. |

### 7.2 User experience requirements

| ID | Requirement |
|---|---|
| UX-001 | Do not require workout preplanning. |
| UX-002 | Do not require rest recording. |
| UX-003 | Make location and equipment instance selection optional. |
| UX-004 | Require only essential exercise metadata. |
| UX-005 | Use progressive disclosure for exercise metadata. |
| UX-006 | Default unilateral logging to shared measurements with optional independent sides. |
| UX-007 | Plans shall not restrict actual performance logging. |
| UX-008 | Scheduling shall be optional and configurable. |
| UX-009 | Require only minimum applicable cardio measurements. |
| UX-010 | Present fields according to exercise applicability. |
| UX-011 | Display only applicable analytical statistics. |
| UX-012 | Provide five primary navigation destinations. |
| UX-013 | Provide expandable exercise sections and inline editing. |
| UX-014 | Minimize manual input and unnecessary interactions. |
| UX-015 | Use appropriate numerical mobile keyboards. |
| UX-016 | Progressively disclose advanced measurements. |
| UX-017 | Communicate synchronization status unobtrusively. |
| UX-018 | Provide responsive mobile and desktop layouts. |

### 7.3 Non-functional requirements

| ID | Requirement |
|---|---|
| NFR-001 | Permit extension to additional activity types. |
| NFR-002 | Automatically save local changes. |
| NFR-003 | Recover interrupted workouts. |
| NFR-004 | Preserve historical records when exercise definitions change or are archived. |
| NFR-005 | Permit extension of measurement types and training techniques. |
| NFR-006 | Analytical calculations shall be reproducible and explainable. |
| NFR-007 | Maintain functional parity across supported devices. |
| NFR-008 | Follow accessibility practices: readable text, contrast, touch targets, semantic labels, keyboard navigation, text scaling, reduced motion, color-independent information and destructive-action safeguards. |
| NFR-009 | Core functionality shall operate offline after initialization. |
| NFR-010 | Synchronization shall not block core functionality. |
| NFR-011 | Personal data shall remain portable. |
| NFR-012 | Isolate private cloud records between users. |
| NFR-013 | Use secure managed authentication. |
| NFR-014 | Enforce database-level authorization using PostgreSQL RLS. |
| NFR-015 | Protect privileged credentials; never expose service-role secrets in frontend or repository. |
| NFR-016 | Use HTTPS for delivery and cloud communication. |
| NFR-017 | Isolate local account data, including account switching. |
| NFR-018 | Meet performance targets in section 7.4 under representative conditions. |
| NFR-019 | Support long-term data capacity targets in section 7.4. |
| NFR-020 | Maintain automated and manual regression tests. |
| NFR-021 | Maintain appropriate technical documentation. |
| NFR-022 | Preserve data during application and database updates. |
| NFR-023 | Do not interrupt active workouts with forced application updates. |
| NFR-024 | Support modern Safari, Chrome, Edge and Firefox; prioritize installed iPhone PWA and Safari testing. |
| NFR-025 | Maintain modular, readable, testable source code. |

### 7.4 Performance and capacity targets

| Operation | Target |
|---|---|
| Cached launch | ≤ 2 s |
| Primary screen navigation | ≤ 300 ms |
| Exercise search | ≤ 200 ms |
| Local set save | ≤ 100 ms |
| Standard analytics | ≤ 1 s |
| History loading | ≤ 1 s |
| Interaction feedback | ≤ 100 ms |
| Cloud synchronization | Non-blocking |

Representative per-user test dataset: ten years, 2,000 workouts, 12,000 exercise records, 50,000 sets, 1,000 definitions and 4,000 body weight records. These are targets, not hard limits or guarantees. Test hardware, browser versions, measurement protocol and percentile thresholds remain to be defined.

## 8. Constraints and dependencies

| ID | Constraint |
|---|---|
| CON-001 | Use appropriately licensed exercise data and media. |
| CON-002 | No AI models or AI services integrated into the application. |
| CON-003 | Never commit personal fitness data to the public repository. |
| CON-004 | Do not sell or monetize personal fitness data. |
| CON-005 | Target $0 recurring cost at personal/small-group scale. |
| CON-006 | Do not introduce paid services without explicit approval. |
| CON-007 | No advertising or third-party behavioral tracking. |
| CON-008 | Minimize unnecessary personal information collection. |

Selected stack: TypeScript, React, standard CSS, Vite, Git/GitHub public repository, GitHub Pages, IndexedDB, PWA service worker/manifest, Supabase Auth and private Supabase Storage in R1.1; Supabase/PostgreSQL synchronization in R3. Public client keys are not privileged secrets; authorization must be enforced server-side. Free-tier limits and provider policies must be verified at integration time. Local operation must remain independent of cloud availability. No App Store distribution or paid domain required. Development uses Windows/macOS and physical iPhone testing. Educational development proceeds in small understood, tested commits; no deadlines. Approved tools: Node.js LTS, npm, Dexie.js, dexie-react-hooks, React Router (hash routing), Zod, Recharts, Lucide React, vite-plugin-pwa/Workbox, Vitest, React Testing Library, Playwright, strict TypeScript, ESLint, Prettier and GitHub Actions. Document architecture, data model, roadmap and decisions separately; GitHub Issues may track work against IDs.

## 9. Release roadmap and scope baseline

### R0 — Engineering foundation

Project initialization, learning TypeScript/React/Vite, Git, architecture, schema design, testing setup and deployment foundation. Design globally unique identifiers and version metadata for eventual sync, without requiring a cloud account.

### R1 — MVP (all 31 capabilities approved)

- [ ] Start, pause, resume and finish workouts
- [ ] Resistance and bodyweight exercise logging
- [ ] Walking, stationary cycling and stretching
- [ ] Weight, repetitions, sets and duration
- [ ] Warm-up and working sets
- [ ] Failure indicator
- [ ] Historical measurement prepopulation
- [ ] Workout and exercise notes
- [ ] Workout completion summary
- [ ] Predefined exercise library
- [ ] Custom exercises
- [ ] Exercise search and filters
- [ ] Recent and favorite exercises
- [ ] Basic exercise metadata
- [ ] Workout history
- [ ] Edit and delete historical workouts
- [ ] Previous exercise performance
- [ ] Basic exercise progression charts
- [ ] Basic personal records
- [ ] Basic training frequency and volume statistics
- [ ] Body weight tracking
- [ ] Installable iPhone PWA
- [ ] Responsive desktop interface
- [ ] IndexedDB local database
- [ ] Offline operation
- [ ] Automatic local saving
- [ ] Interrupted workout recovery
- [ ] JSON backup and restoration
- [ ] CSV export
- [ ] Light and dark themes
- [ ] Configurable measurement units

Checklist indicates implementation status, not approval status. All are approved; none implemented by this specification. Backup restoration must be tested before real use.

### R1.1 — Optional cloud backup

Optional email/password and Google authentication, account recovery, isolated local account databases, explicit local-to-account association, private Supabase Storage snapshots, automatic and manual backup, version retention and explicit remote restoration. Single-primary-device model; separate source histories, no synchronization. Verify provider limits and account isolation before use. Manual backups and account-free operation remain available.

### R2 — Planning and analytics

Templates, repeat previous workouts, planned vs actual, equipment and location profiles, goals, detailed exercise/muscle/cardio analytics, calendar history, advanced filtering, weekly/monthly summaries, recently deleted records, advanced effort measurements. Keep these outside R1 as approved. Additional library management follows the register.

### R3 — Cloud synchronization

Extend R1.1 authentication and account association with PostgreSQL RLS, sync queue, conflict resolution, multi-device persistence and active workout continuation. Test isolation and recovery before inviting additional users.

### R4 — Feature expansion

Should: running, outdoor cycling, swimming, recurring splits, scheduling and reminders. Could: climbing, structured programs, dashboard customization, advanced set techniques, PDF reports, full modification history, custom measurements. Feature visibility preferences and additional reports also follow the register.

### R5 — Advanced analytics

Should: diagnostic statistical analysis and rule-based progression recommendations. Could: predictive and adaptive rule-based analysis. No AI.

### R6 — Optional expansion

Template sharing, workout summary sharing, friends and leaderboards are candidates only. No public profiles or activity feed planned. External fitness imports excluded for now. AI explicitly excluded across all releases.

## 10. Acceptance criteria and traceability

The following are release-level tests, supplemented by requirement-specific unit, integration and end-to-end tests. All 13 original MVP scenarios are approved. Additional safeguards below operationalize existing requirements; exact implementation is deferred to design.

| Test | Scenario and pass condition | Traceability |
|---|---|---|
| AT-01 | Install on iPhone; launch from home screen after initial online setup. | NFR-009, NFR-024 |
| AT-02 | Disable network after initialization; start, log, finish and reopen a workout; history and local analytics remain available. | FR-001–013, NFR-009 |
| AT-03 | Start an empty workout without a template or account. | FR-002, FR-136, UX-001 |
| AT-04 | Dynamically add six exercises; search predefined/custom definitions and reorder without data loss. | FR-014–018, FR-041–050 |
| AT-05 | Record different weights and reps per set; only explicitly completed sets enter actual performance statistics. | FR-010, FR-027, FR-135 |
| AT-06 | Force-close after a saved set; reopen and recover active workout and recorded values. | FR-039, NFR-002–003 |
| AT-07 | Switch unfinished exercises and return; all previously saved performance remains intact. | FR-017, FR-020 |
| AT-08 | Finish workout; summary matches completed data, permits review/edit, and saves exactly one completed workout. | FR-134, FR-135 |
| AT-09 | Start another comparable exercise session; prior performance is visible and prepopulated sets remain uncompleted. | FR-027–029 |
| AT-10 | View progression, volume and personal records against known fixture data; warm-up exclusions and unit conversions are correct. | FR-101–109, DR-010–015 |
| AT-11 | Export a complete versioned JSON backup and CSV; files can be stored outside the browser and contain expected records. | FR-125–126, FR-147, DR-020 |
| AT-12 | Restore a valid backup into an empty test database; compare IDs, relationships, measurements and preferences. Invalid backup must not alter existing records. | FR-149, DR-021 |
| AT-13 | Upgrade application with historical data and active workout; no forced interruption or lost records; desktop core workflows work responsively. | NFR-007, NFR-022–024 |
| AT-14 | Log intentional walk, stationary cycling and stretching separately and within mixed sessions; applicable fields and totals are correct. | FR-007–008, FR-087–088, FR-097 |
| AT-15 | Change display units, log a measurement in alternate units and verify original data is preserved. | FR-101–102, DR-010–013 |
| AT-16 | Edit/delete historical performance; dependent analytics update; destructive actions require safeguards. | FR-036–037, FR-109, FR-133 |
| AT-17 | Simulate failed related write or failed restore; no partially committed logical record set remains. | NFR-002, DR-021 |
| AT-18 | Verify themes, keyboard navigation, readable controls and touch usability on supported devices. | FR-129, NFR-008 |
| AT-19 (R2) | Modify a template after completing a workout; original plan and actual history remain unchanged. | FR-061–066, FR-080, DR-005–006 |
| AT-20 (R2) | Delete a record; exclude it from analytics, restore within retention window, then test permanent purge. | FR-144–146 |
| AT-21 (R1.1/R3) | Create two accounts; attempt unauthorized reads/writes and account switching; no cross-account exposure. | NFR-012–017 |
| AT-22 (R3) | Make offline changes on two devices, reconnect; independent changes converge, incompatible versions are preserved, failed sync retries without data loss. | FR-139–143, NFR-010 |
| AT-23 (R3) | Migrate local history to account, then initialize a second device and resume latest synchronized workout. | FR-138, FR-151 |
| AT-24 (R3) | Delete personal data and synchronize deletion; stale device does not silently resurrect deleted records. | FR-152, DR-019 |
| AT-25 (R4/R5) | Validate new activity calculations, reminder permission denial, and deterministic recommendation explanations against fixtures. | FR-075–079, FR-089–092, FR-119–123 |
| AT-26 (R1.1) | Upload a backup, simulate failure and retry; restore a retained generation on another device; verify separate source histories and private access. | FR-162–164, NFR-012–017 |
| AT-27 (R1) | Restore over populated data; preview replacement, create safety backup, reject invalid data and verify rollback on failure. Verify reminder settings. | FR-149, FR-161, DR-021 |
| AT-28 (R1.1) | Associate existing local records with an account without loss; switch accounts and verify isolation and account-free access. | FR-136–138, NFR-017 |

Traceability: BR-001 maps primarily to FR-001–105 and UX-001–016; BR-002 to FR-106–128 and NFR-006; BR-003 to FR-001–013, FR-073–105 and FR-115. Each FR has a release assignment in section 5; cross-cutting DR/UX/NFR/CON apply wherever relevant. During design, maintain a requirement-to-test matrix at individual ID granularity; the table above is the initial scenario-level matrix, not evidence of completed verification.

## 11. Open technical decisions and assumptions

The following require discussion or validation during system design; this SRS does not silently resolve them:

- Exact entity schema, transaction boundaries, indexes and migration implementations; Dexie and atomic transaction principles approved.
- Exercise dataset source, licensing, initial metadata coverage and media availability.
- Precise formulas, valid rep ranges, compatible volume aggregation, missing-data handling and PR tie rules.
- Timer pause semantics, swimming lap definition, time-zone and calendar boundary behavior.
- Exact backup schema, safety-copy workflow, reminder interface and recovery UX; replacement restoration and reminders approved. No claim of automatic independent backups in R1.
- iOS storage persistence/eviction behavior, service-worker update lifecycle, notification feasibility and background execution limitations.
- Sync protocol, version ordering, deletion retention, account switching, session expiry offline, conflict resolution UX and migration rollback.
- Supabase free-tier limits, email delivery configuration, Google OAuth setup and security tests before R1.1 and R3.
- Exact supported browser versions, performance benchmark hardware and accessibility verification procedure.
- Precise allocation of basic vs detailed metrics and optional measurement fields across releases; section 5 is the proposed ID-level decomposition of the approved capability scope, subject to review before implementation.
- Final branding, visual design, package versions and detailed test configuration; repository and dependency architecture approved.

Assumptions: initial installation and data initialization require connectivity; offline access is limited to locally available data; users maintain independent backups even after cloud persistence is available; cloud availability is not guaranteed; no external wearable or health integrations are assumed. Personal backups may contain sensitive data and must be stored responsibly.

## 12. Revision history and change control

| Version | Date | Description |
|---|---|---|
| 1.0 | 2026-11-23 | Consolidation of ten elicitation phases; approved capability scope, 160 functional requirements, 3 business, 21 data, 18 UX, 25 non-functional and 8 constraints (235 registered requirements). ID-level release allocation and detailed test cases are proposed for review. |

| 1.1 | 2026-11-28 | Reconciled ADR-001–126; added R1.1, moved authentication and account association earlier, approved replacement restore and reminders, added FR-161–164 and AT-26–28. 239 registered requirements; no implementation verification. |

Preserve identifiers when refining requirements. Record changes and rationale in version control; do not silently renumber or remove approved requirements. New requirements should receive new IDs. Future candidates require explicit scope decisions before implementation. Architecture decisions are documented separately. Detailed database design, interface design, environment setup and incremental implementation follow.
