# Fitness App

A local-first, mobile-first progressive web application (PWA)
for workout tracking and fitness analytics.

## Project Overview

Fitness App is designed to simplify workout logging while
providing detailed historical performance and fitness analytics.

The primary target platform is iPhone, with responsive desktop
support for macOS and Windows.

The project emphasizes offline functionality, data ownership,
maintainability, and incremental development.

## Planned MVP Features

- Resistance and bodyweight workout tracking
- Walking, stationary cycling, and stretching
- Exercise library and custom exercises
- Workout history and historical performance
- Exercise progression and personal records
- Training frequency and volume analytics
- Body weight tracking
- Offline operation and automatic local saving
- JSON backup and restoration
- CSV export
- Light and dark themes
- Configurable measurement units
- Installable progressive web application

## Planned Technology Stack

| Category           | Technology                |
| ------------------ | ------------------------- |
| Language           | TypeScript                |
| UI                 | React                     |
| Styling            | CSS                       |
| Build tooling      | Vite                      |
| Local database     | IndexedDB / Dexie         |
| Routing            | React Router              |
| Validation         | Zod                       |
| Charts             | Recharts                  |
| Icons              | Lucide                    |
| PWA                | Vite PWA Plugin / Workbox |
| Unit testing       | Vitest                    |
| Component testing  | React Testing Library     |
| End-to-end testing | Playwright                |
| Code quality       | ESLint / Prettier         |
| CI/CD              | GitHub Actions            |
| Hosting            | GitHub Pages              |

## Project Documentation

- [Software Requirements Specification](docs/SRS.md)
- [System Architecture](docs/ARCHITECTURE.md)
- [Architectural Decision Register](docs/DECISIONS.md)
- [Data Model](docs/DATA_MODEL.md)
- [UI/UX Design Specification](docs/UI_UX.md)

## Development Environment

- Node.js 24.22.3
- npm 11.19.1
- Git
- Visual Studio Code (recommended)

The project's Node.js version is specified in `.nvmrc`.

## Project Status

Currently in project initialization (R0).

Requirements engineering, system architecture, data modeling,
and UI/UX design have been completed.

Application implementation has not yet begun.

## Development Approach

- Incremental implementation
- Local-first architecture
- Automated testing
- GitHub Flow
- Conventional Commits
- Documentation-driven development
