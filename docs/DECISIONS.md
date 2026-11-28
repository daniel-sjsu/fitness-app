# Fitness App — Architectural Decision Register

**Baseline:** 2026-11-28 · **Status:** Accepted (ADR-001–126)

This register consolidates approved decisions from the architecture discussions. Entries summarize the decision and its rationale or implementation implication; they are not verbatim meeting transcripts. See [ARCHITECTURE.md](ARCHITECTURE.md) for the integrated design and [SRS.md](SRS.md) for requirements. Acceptance does not imply implementation or verification.

## 1. System architecture

| ID | Decision | Rationale / implication |
|---|---|---|
| ADR-001 | Local-first architecture | IndexedDB is the operational source; local features do not depend on cloud availability. |
| ADR-002 | Incremental architectural evolution | Stable IDs, version metadata and storage boundaries now; distributed synchronization machinery in R3. Authentication is brought forward by ADR-109. |
| ADR-003 | Permanent local-only mode | Accounts and cloud services remain optional. |
| ADR-004 | Full local replication | Each synchronized device retains complete structured fitness data; media may be handled separately. |

## 2. Application architecture

| ID | Decision | Rationale / implication |
|---|---|---|
| ADR-005 | Modular monolith | One deployable PWA; cohesive functional modules without microservices. |
| ADR-006 | Pragmatic layering | Separate presentation, application, domain and infrastructure without unnecessary abstraction. |
| ADR-007 | Framework-independent domain | Fitness rules and calculations remain independent of React and storage. |
| ADR-008 | Selective dependency inversion | Explicit contracts at important infrastructure boundaries. |
| ADR-009 | Repository persistence | Encapsulate storage access; preserve coordinated atomic transactions. |
| ADR-010 | Lightweight dependency injection | Ordinary TypeScript functions and constructors; no DI framework. |
| ADR-011 | Hybrid feature organization | Feature-oriented source with shared infrastructure and reusable components. |

## 3. Technology

| ID | Decision | Rationale / implication |
|---|---|---|
| ADR-012 | Node.js LTS and npm | Reproducible development tooling; no production Node server required. |
| ADR-013 | Dexie.js | Simplify IndexedDB queries, transactions and migrations behind repositories. |
| ADR-014 | React Router hash routing | Avoid nested-route refresh failures on GitHub Pages. |
| ADR-015 | Minimal justified dependencies | Evaluate maintenance, licensing, cost, compatibility and necessity. |
| ADR-016 | Zod | Runtime validation at trust boundaries, distinct from domain rules. |
| ADR-017 | Recharts | React-oriented chart rendering; analytics computed separately. |
| ADR-018 | vite-plugin-pwa and Workbox | Standard manifest/service-worker tooling rather than custom caching infrastructure. |
| ADR-019 | Vitest, React Testing Library, Playwright | Layered automated verification. |
| ADR-020 | Strict TypeScript, ESLint, Prettier | Static checks and consistent code quality. |
| ADR-021 | Native date/time APIs initially | Add date libraries only when justified. |
| ADR-022 | Lucide React | Consistent icons without a full UI framework. |

## 4. Data architecture

| ID | Decision | Rationale / implication |
|---|---|---|
| ADR-023 | Separate definitions, sessions and sets | Distinguish reusable exercise identity from recorded performance. |
| ADR-024 | Common workout/session structure, activity-specific measurements | Support multiple activities without irrelevant mandatory fields. |
| ADR-025 | Stable relationships and referential integrity | Application and persistence enforce relationships absent native IndexedDB foreign keys. |
| ADR-026 | Preserve historical measurement context | Definition changes cannot silently reinterpret history. |
| ADR-027 | Pragmatic normalization | Reduce duplication and update anomalies. |
| ADR-028 | Hybrid IndexedDB storage | Separate core records; nest cohesive attributes. |
| ADR-029 | Recorded measurements authoritative | Derived analytical results are reproducible, not independent facts. |
| ADR-030 | On-demand analytics initially | Cache only when measured performance justifies invalidation complexity. |
| ADR-031 | UUIDv4 user IDs and stable predefined IDs | Preserve identity across edits, restore and synchronization. |
| ADR-032 | Separate performance, creation and modification timestamps | Avoid conflating actual activity and data entry. |
| ADR-033 | Basic record revisions from R1 | Distributed versioning deferred to R3. |
| ADR-034 | Incremental deletion | Permanent deletion R1, recoverable deletion R2, synchronization-aware deletion R3. |
| ADR-035 | Independent versions | Application, schema, record and backup format evolve independently. |
| ADR-036 | Preserve original values and units | Normalize for calculation without rewriting history. |
| ADR-037 | Native numeric representation | Explicit finite validation, rounding and precision policies. |
| ADR-038 | Distinguish zero, unknown and inapplicable | Prevent misleading defaults and calculations. |
| ADR-039 | Preserve resistance and equipment context | Include implement/side conventions and historical bodyweight context. |
| ADR-040 | UTC instants, time zone and local dates | Preserve historical calendar meaning; do not invent unknown instants. |
| ADR-041 | Timestamp-based timers | Persist lifecycle information; reconstruct after suspension. |
| ADR-042 | Access-pattern-driven indexes | Measure query performance; avoid unnecessary indexes. |
| ADR-043 | Atomic transactions | Related writes succeed or fail together. |
| ADR-044 | Transactional revision checks | Protect critical writes from stale overwrites. |
| ADR-045 | Sequential tested schema migrations | Preserve historical data and measurement semantics. |
| ADR-046 | Non-destructive migration failure handling | Never automatically reset incompatible or failed databases. |
| ADR-047 | Representative performance and migration verification | Synthetic datasets and supported physical devices. |

## 5. Application state

| ID | Decision | Rationale / implication |
|---|---|---|
| ADR-048 | Composable React components | Cohesive reusable interface responsibilities. |
| ADR-049 | Unidirectional data flow | Typed props down, explicit callbacks up. |
| ADR-050 | Narrow state ownership | Lift transient state only when sharing requires it. |
| ADR-051 | IndexedDB authoritative persistent state | Avoid independent React copies of domain truth. |
| ADR-052 | Derive calculated state | Avoid redundant values that can become inconsistent. |
| ADR-053 | useState and useReducer | Simple local state by default; reducer for complex transient transitions. |
| ADR-054 | Selective React Context | Shared preferences and dependencies, not a universal store. |
| ADR-055 | Native React state initially | No Zustand or Redux Toolkit for MVP. |
| ADR-056 | Evidence-driven state library reconsideration | Add only for demonstrated complexity or performance. |
| ADR-057 | Asynchronous database operations | Explicit errors and non-blocking UI. |
| ADR-058 | Dexie reactive queries and dexie-react-hooks | Reflect committed database changes in React. |
| ADR-059 | Custom reactive query hooks | Reuse queries while respecting repository boundaries. |
| ADR-060 | Command/query separation | Distinguish modifications from retrieval without full CQRS infrastructure. |
| ADR-061 | Explicit query states | Loading, empty, success and failure are distinct. |
| ADR-062 | Explicit save states | Pending, saving, committed and failed; success only after commitment. |
| ADR-063 | Persist workouts from creation | Lifecycle independent of React component mounting. |
| ADR-064 | No implicit pause or finish | Backgrounding, suspension and closure do not change workout lifecycle. |
| ADR-065 | Hybrid autosaving | Immediate consequential writes; debounce appropriate editable fields. |
| ADR-066 | Separate input, unfinished measurements and completed performance | Temporary form text is not recorded performance. |
| ADR-067 | Immediate feedback, commit-confirmed changes | Avoid falsely reporting consequential changes as saved. |
| ADR-068 | Coordinate pending saves | Prevent stale autosaves and completion races. |
| ADR-069 | Recover from persistent records | Do not serialize React UI as the recovery source. |
| ADR-070 | Isolate timer rendering | No periodic database writes merely to display elapsed time. |
| ADR-071 | Explicit persistence failure handling | Preserve recoverable input, retry or recover appropriately. |
| ADR-072 | Native form management | Dedicated form library only when justified. |
| ADR-073 | Layered validation | Presentation, schema, domain and persistence checks; reuse rules. |
| ADR-074 | Evidence-driven optimization | Profile against SRS targets before additional optimization. |
| ADR-075 | Controlled initialization and error isolation | Explicit startup states, error boundaries and non-destructive recovery. |

## 6. Business logic

| ID | Decision | Rationale / implication |
|---|---|---|
| ADR-076 | Pragmatic functional domain model | Focused, preferably pure TypeScript functions and types. |
| ADR-077 | Explicit workout lifecycle | One unfinished live workout per local database; logging/editing permitted while paused. |
| ADR-078 | Independent exercise and set semantics | Preserve session identity, purpose, failure and explicit completion separately. |
| ADR-079 | Activity-specific validation | Applicable fields and completion requirements; hard constraints distinct from warnings. |
| ADR-080 | Centralized performance compatibility | Reuse comparison rules across suggestions, history and analytics. |
| ADR-081 | Historical measurement association | Recent compatible completed performance as editable suggestions; preserve applicable bodyweight context. |
| ADR-082 | Atomic idempotent finalization | Resolve pending writes, review summary, finalize existing workout once; no automatic set completion. |
| ADR-083 | Targeted undo and destructive safeguards | Compensating operations and appropriate confirmation. |

## 7. Analytics

| ID | Decision | Rationale / implication |
|---|---|---|
| ADR-084 | Centralized analytical processing | Separate selection, normalization, calculation and presentation. |
| ADR-085 | Resistance volume semantics | Implement counts, working/warm-up separation and compatible aggregation. |
| ADR-086 | Multidimensional progression and records | Eligible completed performance; distinguish ties and improvements; recalculate after edits. |
| ADR-087 | Transparent estimated metrics | Measured versus estimated; Epley candidate pending validation. |
| ADR-088 | Consistent temporal analytics | Workouts, active days, frequency and duration distinct; local dates, no overlap double-counting, Monday weeks initially. |
| ADR-089 | Activity-specific cardio and bodyweight analytics | Sufficient valid inputs, equipment context, original observations preserved. |
| ADR-090 | Explicit analytical coverage | Missing is unknown; disclose incomplete coverage. |
| ADR-091 | Reproducible tested analytics | Metric catalog, known fixtures, correction scenarios and representative datasets. |

## 8. Offline and PWA

| ID | Decision | Rationale / implication |
|---|---|---|
| ADR-092 | Independent application and data storage | Workbox version-coordinated precache; IndexedDB remains personal data source. |
| ADR-093 | Explicit offline readiness | Verify initialization, database and essential cached resources. |
| ADR-094 | Offline-first behavior | No mandatory external runtime resources for initialized core features. |
| ADR-095 | Controlled application updates | Notify; defer activation/reload during unfinished workouts where lifecycle permits; coordinate writes and clients. |
| ADR-096 | Stable deployment origin and compatibility | Coordinate paths/scope, isolate development, prevent incompatible database operations. |
| ADR-097 | Best-effort storage persistence | Request persistence, monitor where practical, bound caches; no durability guarantee. |
| ADR-098 | Platform-aware background execution | No continuous execution dependency; evaluate actual notification/sync capabilities. |
| ADR-099 | Physical-device PWA verification | Test installed iPhone behavior beyond automated browser engines. |

## 9. Integrity and recovery

| ID | Decision | Rationale / implication |
|---|---|---|
| ADR-100 | Layered data protection | Prevention, transactions, recovery and independent backups; cloud not a substitute. |
| ADR-101 | Complete versioned JSON backups | Consistent snapshot with IDs, relationships and context; exclude credentials, caches and derived analytics. |
| ADR-102 | Independent backup storage | Portable timestamped files outside browser storage; communicate limitations. |
| ADR-103 | Configurable backup reminders | Seven-day initial default, optional in-app reminder, no workout interruption. |
| ADR-104 | Replacement restoration and safety backups | Preview, confirm, protect readable existing data; explicit exception for inaccessible data. |
| ADR-105 | Validated atomic restoration | Validate structure, semantics, compatibility and relationships; coordinate pending writes and clients. |
| ADR-106 | Backward-compatible backup evolution | Separate backup transformations; reject unsupported formats without modifying data. |
| ADR-107 | Structured analytical CSV exports | IDs, units, missing semantics, valid escaping and formula-injection protection. |
| ADR-108 | Non-destructive recovery and verification | Targeted integrity checks, explicit recovery and mandatory backup/restore release gate. |
| ADR-109 | Early optional cloud backup | R1.1 after local MVP; manual backups and local-only mode permanent; sync remains R3. |

## 10. Security and cloud

| ID | Decision | Rationale / implication |
|---|---|---|
| ADR-110 | Public repository security | Separate source, personal data and privileged secrets; dependency and secret checks. |
| ADR-111 | Pragmatic local security | HTTPS, safe rendering, validation; defer custom local authentication/encryption. |
| ADR-112 | Managed optional authentication | Supabase Auth in R1.1, email/password, recovery and optional Google; account-free mode retained. |
| ADR-113 | Versioned private cloud backups | Reuse JSON, automatic triggers, multiple generations, explicit restore. |
| ADR-114 | Server-enforced authorization | Ownership policies and unauthorized-access testing. |
| ADR-115 | Local account isolation and migration | Separate databases, preserve local data and prevent cross-account exposure/uploads. |
| ADR-116 | Separate backup and synchronization | Primary-device backup model, source histories distinct; distributed sync R3. |
| ADR-117 | Privacy and infrastructure constraints | Minimal data, no tracking, verify provider limits and security; paid services require approval. |

## 11. Organization and QA

| ID | Decision | Rationale / implication |
|---|---|---|
| ADR-118 | Incremental repository organization | Hybrid features, shared infrastructure, app initialization, docs and cross-feature tests. |
| ADR-119 | GitHub Flow | Stable main, short-lived branches, pull requests and Conventional Commits. |
| ADR-120 | Lightweight requirements-based tracking | GitHub Issues grouped by release and acceptance criteria; no deadlines. |
| ADR-121 | Risk-based testing | Unit, component, integration, E2E and physical-device tests; no arbitrary coverage target. |
| ADR-122 | Incremental requirements traceability | Map requirements to implementation and actual test results. |
| ADR-123 | Automated integration and deployment | GitHub Actions quality gates before Pages deployment. |
| ADR-124 | Reproducible cross-platform development | Standard Node versions, locked dependencies and commands. |
| ADR-125 | Versioning and documentation | SemVer, tags, maintained docs and explicit change control; independent data versions. |
| ADR-126 | Educational incremental implementation | Small understood, tested changes; concepts introduced as needed. |

## Change control

Do not silently rewrite accepted decisions. Record future changes with new ADR IDs, rationale, affected requirements and superseded IDs. ADR-109 revises the earlier R3-only authentication/cloud timing without changing local-first or R3 synchronization principles. Exact implementation choices remain open where the architecture explicitly defers them.
