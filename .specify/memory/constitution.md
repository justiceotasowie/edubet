<!--
Sync Impact Report
- Version change: unversioned template → 1.0.0 (initial ratification of a complete,
  enforceable project constitution).
- Modified principles: template placeholders → I. Learning Before Wagering; II. Approved
  JavaScript and Express Architecture; III. Clear View and Browser Boundaries;
  IV. Mobile-First Interface; V. Spec-First Delivery and Verification.
- Clarified required header, footer, and navbar partials; error handling; reusable CSS
  classes; lowercase plural route paths; and manual coverage of every route.
- Added sections: Additional Constraints; Development Workflow.
- Removed sections: none; the template's unnamed section slots are now named.
- Templates/guidance: ✅ .specify/templates/plan-template.md
  ✅ .specify/templates/spec-template.md
  ✅ .specify/templates/tasks-template.md
  ✅ .github/agents/speckit.constitution.agent.md
  ✅ .github/agents/speckit.analyze.agent.md
  ✅ .github/agents/speckit.plan.agent.md
  ✅ .github/agents/speckit.specify.agent.md
  ✅ .github/agents/speckit.tasks.agent.md
  ✅ .github/agents/speckit.implement.agent.md
  ✅ .github/prompts/*.prompt.md reviewed; no conflicting project rules found.
  ⚠ README.md and docs/quickstart.md do not exist; no runtime guidance updated.
- Deferred: original adoption date is not recorded; replace the RATIFICATION_DATE TODO
  when the date is confirmed.
- Follow-up: existing server.js still contains inline routes, and the canonical
  app/router/controller/service modules are not yet present; migrate in a separate
  implementation change rather than expanding this constitution-only update.
-->

# iBrainz Constitution

## Core Principles

### I. Learning Before Wagering
iBrainz MUST remain an educational, pay-to-play quiz game for Biology, English,
Mathematics, and Paramilitary recruitment exam preparation. Payment grants access
to a learning game; it MUST NOT create peer-to-peer betting, cash-out winnings, or
an outcome represented as gambling. Questions, explanations, scores, and feedback
MUST serve learning and exam practice. This boundary keeps payments tied to
educational access rather than monetary outcomes.

### II. Approved JavaScript and Express Architecture
The application MUST use Node.js JavaScript with ES modules, Express, EJS, npm,
and nodemon for development. It MUST NOT introduce Next.js, React, or TypeScript.
Express request handling MUST use Express Routers and separate route, controller,
and service modules, with models (or a data module for the question bank),
middleware, configuration, and utilities placed in appropriate modules.
Asynchronous operations MUST use async/await and handle failures explicitly with
try/catch where appropriate. `server.js` MUST be limited to environment/setup
concerns and starting the application; application configuration and route
registration belong in the application module. Configuration and secrets MUST be
read from environment variables, with local values kept in `.env` and never
committed. Local `.env` values MUST be loaded into the process environment during
development. This shared stack keeps deployment simple and makes
request-handling responsibilities clear.

### III. Clear View and Browser Boundaries
EJS pages MUST use reusable header, footer, and navbar partials. Controllers MUST
provide view data; templates MUST render dynamic values with EJS's escaped output
form (`<%=`). User-controlled or otherwise untrusted data MUST NOT be rendered as
raw HTML. EJS files MUST NOT contain inline JavaScript or JavaScript logic;
presentation data and decisions belong in controllers, and browser behavior belongs
in external files. Browser behavior MUST use vanilla JavaScript ES6 modules, with
`const` by default, `let` only for reassigned bindings, and try/catch error handling
for fallible operations. These boundaries keep presentation, request handling, and
browser behavior maintainable.

### IV. Mobile-First Interface
All user-facing screens MUST be designed and styled mobile-first using plain CSS.
Layouts, controls, quiz questions, timers, payment steps, and feedback MUST remain
usable on narrow phone screens before enhancements for larger viewports are added.
Styles MUST live in `/public/css` and use reusable classes rather than duplicated
one-off rules. Do not introduce a CSS or frontend framework without an explicit
constitution amendment. This prioritizes the mobile viewport that every feature is
required to verify.

### V. Spec-First Delivery and Verification
Before implementation code is written for a feature, its scope and acceptance
criteria MUST be recorded or updated in the root product specification,
`iBrainz-Spec.md`, and in the applicable feature specification. Work MUST be
limited to one feature per branch, and commits MUST clearly describe the change.
Routes MUST use lowercase plural resource paths where applicable (for example,
`/quizzes` and `/subjects`). Every application route MUST be manually tested;
feature checks MUST record the results for routes affected by the feature and
affected mobile layouts. Quiz changes MUST verify timer expiry and scoring;
payment changes MUST use provider test/sandbox keys and verify the
payment-to-game access flow.
Automated tests are welcome when requested or already established, but manual
acceptance checks remain required and MUST NOT be represented as automated tests.
This prevents unreviewed scope drift and makes critical learner flows verifiable.

## Additional Constraints

- The canonical application layout is:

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

- JavaScript module and EJS filenames MUST use lowercase kebab-case; directories
  MUST use lowercase names. JavaScript variables and functions MUST use
  camelCase, and constructors/classes (if introduced) MUST use PascalCase.
- Route URL paths MUST use lowercase plural resource names where applicable,
  such as `/quizzes` and `/subjects`.
- EJS shared layout MUST include header, footer, and navbar partials.
- The question bank MUST be organized under `src/models/` or `src/data/`.
- Frontend JavaScript MUST be vanilla ES6 modules under `public/js/`; styles MUST
  be plain mobile-first CSS under `public/css/`.
- New features MUST preserve the separation between routes, controllers, services,
  EJS views, and static browser assets. A different structure requires a recorded
  rationale and an explicit amendment before adoption.
- Local `.env` files MUST remain untracked. Payment credentials MUST never appear
  in source, templates, logs, or committed configuration.

## Development Workflow

- Create a dedicated branch for one feature; do not combine unrelated features.
- Update the product specification and feature acceptance criteria before writing
  code. Implementation plans and tasks MUST use the approved stack and directory
  layout.
- Use `npm` for dependency and script management and `nodemon` for local
  development. Avoid adding dependencies when the approved stack can satisfy the
  feature.
- Before completion, record and complete manual checks for every application route
  and affected mobile layouts. Include quiz timer/scoring behavior and payment
  flow in provider test mode when applicable; record feature-specific results
  with the feature tasks.
- Commits MUST be focused and use clear descriptions of the feature or fix.

## Governance

This constitution is the governing standard for product scope, architecture, and
delivery. Feature specifications, plans, tasks, implementation, and reviews MUST
comply with its MUST statements. A conflict MUST be resolved by amending the
constitution through an explicit, reviewed change before implementation proceeds;
plans MUST record any approved exception and its rationale.

Amendments require a written change to this file, a summary of the affected
principles, a compatibility assessment, and synchronized updates to dependent
templates and agent guidance. Changes MUST be reviewed before they are treated as
binding. Every feature review MUST check stack, structure, rendering boundaries,
mobile usability, spec-first workflow, and applicable manual verification.

Version numbers follow semantic versioning: MAJOR for backward-incompatible
governance or principle changes, MINOR for new principles or materially expanded
requirements, and PATCH for clarifications and non-semantic refinements. The
ratification date is retained across amendments; the last-amended date changes
whenever this constitution changes.

**Version**: 1.0.0 | **Ratified**: TODO(RATIFICATION_DATE): original adoption date not recorded | **Last Amended**: 2026-12-17
