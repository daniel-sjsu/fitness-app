# R1 wireframes

Static text wireframes for GitHub review. Illustrative values only; not implementation or measured layouts. Full labels and semantic controls required in production. See ../UI_UX.md for behavior.

## Mobile shell and workout

```text
┌──────────────────────────────┐
│ Back & Biceps       24:38 Ⅱ │
│ Saved on device              │
│ Lat Pulldown            ⋯ ▴ │
│ Set Previous   lb Reps Done │
│ W   70×12      70  12   ☑   │
│ 1   105×10    110  10   ☑   │
│ 2   110×8     110   8   ☐   │
│ + Add set                    │
│ Cable Row                 ▾ │
│ + Add exercise               │
│ Review workout               │
│ Home Workout History Stats More
└──────────────────────────────┘
```

Narrow fallback: Set 2 · Working → Previous 110×8 → labeled weight and reps → Complete set. Review: duration, exercise count, working sets, reps, applicable volume, potential PRs, notes, unfinished-removal warning; Continue / Confirm finish.

## Home and exercise selection

```text
Home                         Settings
[Start workout]
[Walk] [Cycling] [Stretch]
Backup recommended (if due)
This week: workouts | time
           sets     | volume
Mon Tue Wed Thu Fri Sat Sun
Recent workouts (3)          View all
Personal record (if eligible)
Body weight 175.2 lb         Log
Data status
Home Workout History Stats More

Add exercise                 Close
[Search name or alias]
Recent | Favorites | All    Filters
Lat Pulldown                 +
Cable Row                    +
Pull-up                      +
Create custom exercise
Select multiple (optional)
```

## History, analytics and weight

```text
History                      Log past
November 2026
  Nov 28 Back & Biceps  48 min  >
  Nov 25 Walk           30 min  >
October 2026 ...

Workout detail               Edit
Date / duration / applicable totals
Lat Pulldown                 ▾
Recorded sets / original units / notes
Progression                  >
Delete workout (confirmation)

Stats                        Period
Workouts | Working sets
Time     | Volume
Training frequency [chart]
Resistance volume  [chart]
Exercise progression         >
Personal records             >
Body weight                  >

Log body weight
Weight [175.2] [lb/kg]
Date [date]  Time [optional known]
Notes [optional]
[Save measurement]
```

Analytics and bodyweight exact period and trend defaults remain subject to original phase-detail verification.

## Settings and recovery

```text
More                         Settings
Exercise library             Appearance: System/Light/Dark
Body weight                  Independent measurement units
Settings                     Default sets / rest timer
Data management              Backup reminders
About                        Version

Data management
Local database: Accessible
Record counts / origin storage estimate
Last confirmed external backup: date
[Create JSON backup]
[Restore from backup]
Export CSV: Workouts / Performance /
            Body weight / Exercises
Storage and diagnostics
Delete all personal data

Restore: Select → Validate → Preview
Current vs backup counts / unfinished impact
Retain safety backup (or explicit exception)
Type RESTORE → Replace → Verify

Recovery: unsafe writes blocked
Retry access | Preserve readable data
Restore validated backup | Technical details
Advanced reset (explicit confirmation)
```

## Desktop shell

```text
┌──────────────┬────────────────────────────────────────────┐
│ Fitness App  │ Home                 [Start workout]       │
│ Home         │ Workouts | Time | Sets | Volume            │
│ Workout      │ Recent workouts          Personal progress │
│ History      │ Workout list             Body weight       │
│ Stats        │                          Backup status     │
│ More         │                                            │
│ Return to    │                                            │
│ workout      │                                            │
└──────────────┴────────────────────────────────────────────┘
```

Desktop workout: shared set table plus contextual previous performance/notes/overview panel where space permits. History: list and selected detail side by side. Stats: metric grid and comparative chart columns. Medium: compact navigation rail. Mobile: bottom tabs, safe-area padding, keyboard-aware focused entry. All modes share state and commands.
