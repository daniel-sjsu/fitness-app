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

### Requirements

- Node.js 24.x (recommended: 24.22.3)
- npm 11.x (recommended: 11.19.1)
- Git
- Visual Studio Code (recommended)

The project's development Node.js version is specified in `.nvmrc`. Supported Node.js and npm versions are declared in `package.json`.

### Getting Started

Clone the repository:

```bash
git clone https://github.com/daniel-sjsu/fitness-app.git
cd fitness-app
```

If using NVM, select the project's Node.js version:

```bash
nvm use
```

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

### Available Commands

| Command                | Description                                           |
| ---------------------- | ----------------------------------------------------- |
| `npm ci`               | Install dependencies from the lockfile                |
| `npm run dev`          | Start the development server                          |
| `npm run build`        | Validate TypeScript and generate the production build |
| `npm run preview`      | Serve the production build locally                    |
| `npm run lint`         | Run ESLint validation                                 |
| `npm run typecheck`    | Run TypeScript validation                             |
| `npm run format`       | Automatically format project files                    |
| `npm run format:check` | Check formatting without modifying files              |
| `npm test`             | Run unit and component tests                          |
| `npm run test:watch`   | Run tests in watch mode                               |
| `npm run test:e2e`     | Build and run end-to-end browser tests                |
| `npm run test:e2e:ui`  | Open the interactive Playwright test interface        |
| `npm run check`        | Run consolidated code quality checks and tests        |

## Continuous Integration and Deployment

Production: https://daniel-sjsu.github.io/fitness-app/

GitHub Actions automatically verifies pull requests and changes to
the main branch.

Verification includes:

- Prettier formatting checks.
- ESLint validation.
- TypeScript validation.
- Unit and component tests.
- Production builds.
- Cross-browser end-to-end tests.

Successful verification of changes to main triggers deployment
to GitHub Pages.

The main branch is protected and requires passing CI checks
before merging pull requests.

## Known Dependency Issues

As of 2026-11-29, npm audit reports four moderate vulnerabilities
associated with the PWA build tooling.

Affected dependency chain:

vite-plugin-pwa → workbox-build → glob → minimatch

Security advisories:

- GHSA-3g3m-2fjr-6pw4
- GHSA-g3hv-75wg-m249

The production dependency audit reports zero known vulnerabilities.

Remediation is deferred pending compatible upstream fixes.
Forced dependency downgrades and overrides are avoided to preserve
compatibility with the current build tooling.

Reassess during dependency maintenance and before the R1 release.

### Testing Strategy

The project follows a pragmatic, risk-based testing strategy.

- Vitest for business logic, calculations, and data processing.
- React Testing Library for important component interactions.
- Playwright for critical workflows and browser compatibility.
- Manual testing for visual quality, usability, and physical devices.

Testing prioritizes data integrity, persistence, backup and restoration,
workout recovery, and calculation accuracy.

Install Playwright browser binaries before running end-to-end tests
on a newly configured development environment:

    npx playwright install chromium firefox webkit

### Code Quality

The project uses strict TypeScript, ESLint, and Prettier.

Before submitting changes, run:

```bash
npm run format:check
npm run lint
npm run build
```

VS Code workspace settings and recommended extensions are included in the repository. LF line endings are enforced through Git attributes and Prettier.

## Project Organization

The application follows a hybrid feature-oriented architecture.

| Path                  | Responsibility                                     |
| --------------------- | -------------------------------------------------- |
| `src/main.tsx`        | Application entry point                            |
| `src/app/`            | Root application component, routing, and providers |
| `src/features/`       | Feature-specific application code                  |
| `src/infrastructure/` | Database, persistence, and external integrations   |
| `src/shared/`         | Shared components, types, and utilities            |
| `src/index.css`       | Global styles                                      |
| `public/`             | Static application assets                          |
| `tests/`              | Integration and end-to-end tests                   |
| `docs/`               | Engineering documentation                          |
| `.vscode/`            | Shared editor configuration                        |

Directories are introduced incrementally as their responsibilities are implemented. The table describes the intended project organization, not necessarily the current filesystem structure.

See [System Architecture](docs/ARCHITECTURE.md) for additional architectural details.

## Project Status

Current release: v0.1.0 — R0 Engineering Foundation

### Completed

- Phase 01 — Requirements Engineering
- Phase 02 — Architecture Design
- Phase 03 — Data Model Design
- Phase 04 — UI/UX Design
- Phase 05 — Project Initialization

### Upcoming

- R1 — Minimum Viable Product implementation

The engineering foundation is established, including development
tooling, automated testing, continuous integration, continuous
deployment, PWA installation, and offline application shell support.

Fitness tracking functionality and persistent data storage
are pending implementation.

## Development Approach

- Incremental implementation
- Local-first architecture
- Automated testing
- GitHub Flow
- Conventional Commits
- Documentation-driven development

## Progressive Web App

Fitness App supports installation on compatible devices and
offline loading after initial application resource caching.

### iPhone Installation

1. Open the production website in Safari.
2. Select Share.
3. Select Add to Home Screen.
4. Enable Open as Web App if available.
5. Launch Fitness App from the home screen.

### Verified Capabilities

- Service worker registration and activation.
- Application resource precaching.
- Desktop offline application loading.
- Physical iPhone installation.
- Standalone application display on iPhone.
- Physical iPhone offline cold launch.

### Current Limitations

- Offline support currently covers the application shell.
- Persistent workout data storage is not yet implemented.
- Application update notifications are console-based.
- Workout-aware update protection is pending implementation.
