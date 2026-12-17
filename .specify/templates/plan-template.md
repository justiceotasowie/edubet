# Implementation Plan: [FEATURE]

**Branch**: `[###-feature-name]` | **Date**: [DATE] | **Spec**: [link]
**Input**: Feature specification from `/specs/[###-feature-name]/spec.md`

**Note**: This template is filled in by `/speckit.plan`. See
`.github/agents/speckit.plan.agent.md` for the execution workflow.

## Summary

[Extract from feature spec: primary requirement + technical approach from research]

## Technical Context

<!--
  ACTION REQUIRED: Replace the content in this section with the technical details
  for the project. The structure here is presented in advisory capacity to guide
  the iteration process.
-->

**Language/Version**: JavaScript (Node.js, ES modules)  
**Primary Dependencies**: Express, EJS, npm, nodemon  
**Storage**: [if applicable, e.g., PostgreSQL, CoreData, files or N/A]  
**Testing**: Manual route, timer, scoring, payment-test-mode, and mobile-viewport checks as applicable; automated tests if requested or already established  
**Target Platform**: Mobile-first web application  
**Project Type**: Web application  
**Performance Goals**: [domain-specific, e.g., 1000 req/s, 10k lines/sec, 60 fps or NEEDS CLARIFICATION]  
**Constraints**: [domain-specific, e.g., <200ms p95, <100MB memory, offline-capable or NEEDS CLARIFICATION]  
**Scale/Scope**: [domain-specific, e.g., 10k users, 1M LOC, 50 screens or NEEDS CLARIFICATION]

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- Product remains an educational pay-to-play quiz experience for Biology, English,
  Mathematics, and Paramilitary recruitment exams; no peer betting or cash-out
  winnings are introduced.
- Stack remains Node.js JavaScript/ES modules, Express, EJS, npm, and nodemon;
  no Next.js, React, TypeScript, or unapproved frontend/CSS framework is added.
- Express Routers, routes, controllers, and services remain separate; `server.js`
  only handles setup and starts the application. Fallible operations handle errors
  explicitly. Views use EJS partials and escaped
  controller-provided values, with header/footer/navbar partials and no inline
  JavaScript or template logic. Route paths use lowercase plural resources.
- Browser code uses vanilla JavaScript ES6 modules; CSS is plain, mobile-first,
  and organized with reusable classes.
- Root `iBrainz-Spec.md` and the feature specification are current before code
  work; one feature is planned per branch.
- Tasks define manual checks covering every application route and affected mobile
  layouts, plus timer and scoring checks for quiz behavior and provider
  test-mode checks for payment behavior, when applicable.
- Any violation is a blocking issue unless the constitution is amended first.

## Project Structure

### Documentation (this feature)

```text
specs/[###-feature]/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)
<!--
  ACTION REQUIRED: Replace the placeholder tree below with the concrete layout
  for this feature. Delete unused options and expand the chosen structure with
  real paths (e.g., apps/admin, packages/something). The delivered plan must
  not include Option labels.
-->

```text
server.js
src/
├── app.js
├── config/
├── controllers/
├── middleware/
├── models/
├── data/
├── routes/
├── services/
├── utils/
└── views/
    └── partials/
public/
├── css/
├── js/
│   └── modules/
└── images/
```

**Structure Decision**: Use the existing single Express web application with the
constitution's canonical `src/` and `public/` layout. Identify existing paths to
reuse and any new directories needed; do not add a separate frontend project.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |
