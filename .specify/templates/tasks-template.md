---

description: "Task list template for feature implementation"
---

# Tasks: [FEATURE NAME]

**Input**: Design documents from `/specs/[###-feature-name]/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Verification**: Manual acceptance checks are REQUIRED for every feature.
Automated test tasks are included when requested or already established in the
project; do not imply that a manual check is an automated test. Record a manual
test for every application route, in addition to feature-specific route and
mobile checks.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **iBrainz web app**: `server.js`, `src/{app,config,controllers,middleware,models,routes,services,utils,views}/`, `public/{css,js,images}/`
- Use the approved project layout in plan.md; do not create separate frontend/backend projects.

<!-- 
  ============================================================================
  IMPORTANT: The tasks below are SAMPLE TASKS for illustration purposes only.
  
  The /speckit.tasks command MUST replace these with actual tasks based on:
  - User stories from spec.md (with their priorities P1, P2, P3...)
  - Feature requirements from plan.md
  - Entities from data-model.md
  - Endpoints from contracts/
  
  Tasks MUST be organized by user story so each story can be:
  - Implemented independently
  - Tested independently
  - Delivered as an MVP increment
  
  DO NOT keep these sample tasks in the generated tasks.md file.
  ============================================================================
-->

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Review and update root iBrainz-Spec.md and feature acceptance criteria before implementation
- [ ] T002 Verify the planned feature uses the approved Node.js/Express/EJS architecture and existing project structure
- [ ] T003 [P] Record manual acceptance checks for all application routes and affected mobile layouts in the feature documentation

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

Examples of foundational tasks (adjust based on the feature and project):

- [ ] T004 Setup database schema and migrations framework
- [ ] T005 [P] Implement authentication/authorization framework
- [ ] T006 [P] Setup API routing and middleware structure
- [ ] T007 Create base models/entities that all stories depend on
- [ ] T008 Configure error handling and logging infrastructure
- [ ] T009 Setup environment configuration management

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - [Title] (Priority: P1) 🎯 MVP

**Goal**: [Brief description of what this story delivers]

**Independent Test**: [How to verify this story works on its own]

### Verification for User Story 1

- [ ] T010 [P] [US1] Add automated test for [endpoint or journey] in the established test location (only when requested or already established)
- [ ] T011 [P] [US1] Document manual route and mobile-viewport checks for [user journey] in feature quickstart.md

### Implementation for User Story 1

- [ ] T012 [P] [US1] Create [Entity1] model in src/models/[entity1].js
- [ ] T013 [P] [US1] Create [Entity2] model in src/models/[entity2].js
- [ ] T014 [US1] Implement [service] in src/services/[service].js (depends on T012, T013)
- [ ] T015 [US1] Implement [endpoint/feature] in the appropriate src/routes/, src/controllers/, and src/views/ files
- [ ] T016 [US1] Add validation and error handling
- [ ] T017 [US1] Add logging for user story 1 operations

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - [Title] (Priority: P2)

**Goal**: [Brief description of what this story delivers]

**Independent Test**: [How to verify this story works on its own]

### Automated Tests for User Story 2 (when requested or already established)

- [ ] T018 [P] [US2] Add automated test for [endpoint] in the established test location
- [ ] T019 [P] [US2] Add automated test for [user journey] in the established test location

### Implementation for User Story 2

- [ ] T020 [P] [US2] Create [entity] model in src/models/[entity].js
- [ ] T021 [US2] Implement [service] in src/services/[service].js
- [ ] T022 [US2] Implement [endpoint/feature] in the appropriate src/routes/, src/controllers/, and src/views/ files
- [ ] T023 [US2] Integrate with User Story 1 components (if needed)

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - [Title] (Priority: P3)

**Goal**: [Brief description of what this story delivers]

**Independent Test**: [How to verify this story works on its own]

### Automated Tests for User Story 3 (when requested or already established)

- [ ] T024 [P] [US3] Add automated test for [endpoint] in the established test location
- [ ] T025 [P] [US3] Add automated test for [user journey] in the established test location

### Implementation for User Story 3

- [ ] T026 [P] [US3] Create [entity] model in src/models/[entity].js
- [ ] T027 [US3] Implement [service] in src/services/[service].js
- [ ] T028 [US3] Implement [endpoint/feature] in the appropriate src/routes/, src/controllers/, and src/views/ files

**Checkpoint**: All user stories should now be independently functional

---

[Add more user story phases as needed, following the same pattern]

---

## Phase N: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] TXXX [P] Documentation updates in docs/
- [ ] TXXX Code cleanup and refactoring
- [ ] TXXX Performance optimization across all stories
- [ ] TXXX [P] Verify every application route and affected mobile layouts manually
- [ ] TXXX [P] Verify quiz timer expiry and scoring manually when quiz behavior changes
- [ ] TXXX [P] Verify payment flow with provider test/sandbox keys when payment behavior changes
- [ ] TXXX [P] Add automated tests only when requested or already established
- [ ] TXXX Run quickstart.md validation

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - May integrate with US1 but should be independently testable
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - May integrate with US1/US2 but should be independently testable

### Within Each User Story

- Automated tests (if included) MUST follow the existing project test conventions
- Required manual acceptance checks MUST be completed and recorded before the feature is done
- Models before services
- Services before endpoints
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, all user stories can start in parallel (if team capacity allows)
- All tests for a user story marked [P] can run in parallel
- Models within a story marked [P] can run in parallel
- Different user stories can be worked on in parallel by different team members

---

## Parallel Example: User Story 1

```bash
# Complete the manual acceptance checks for User Story 1:
Task: "Manually verify the affected route and mobile layout"
Task: "Manually verify quiz timer/scoring or payment test-mode flow when applicable"

# Launch all models for User Story 1 together:
Task: "Create [Entity1] model in src/models/[entity1].js"
Task: "Create [Entity2] model in src/models/[entity2].js"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Complete User Story 1's manual acceptance checks independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Verify independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Verify independently → Deploy/Demo
4. Add User Story 3 → Verify independently → Deploy/Demo
5. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1
   - Developer B: User Story 2
   - Developer C: User Story 3
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Update root iBrainz-Spec.md before implementation code
- Keep one feature per branch and use clear commit descriptions
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
