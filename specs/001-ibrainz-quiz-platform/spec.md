# Feature Specification: iBrainz Educational Quiz Platform

**Feature Branch**: `001-ibrainz-quiz-platform`  
**Created**: 2026-12-17  
**Status**: Draft  
**Input**: User description: "Specify the iBrainz educational quiz platform for Nigerian students preparing for school and paramilitary recruitment exams, including account journeys, subjects and difficulty, paid quiz access, timed quiz results with explanations, leaderboard, admin question management, required EJS pages and exact routes, question and user data, and phased priorities."

## User Scenarios & Testing *(mandatory)*

Implementation priority labels P0–P3 below preserve the priorities in the product
brief; they are independent of story ordering.

### User Story 1 - Discover and start exam practice (Priority: P0)

A student visits iBrainz, browses Biology, English, Mathematics, or Paramilitary,
selects Easy, Intermediate, or Hard, and starts an available quiz using the
applicable access rules.

**Why this priority**: Homepage, quiz, and the initial question bank are the
foundational P0 learning experience.

**Independent Test**: Using an available question bank and an eligible quiz
access state, a reviewer can navigate from the homepage to a selected subject
and level and begin a quiz.

**Acceptance Scenarios**:

1. **Given** a visitor on the homepage, **When** they choose to browse subjects,
   **Then** they can see Biology, English, Mathematics, and Paramilitary.
2. **Given** a learner viewing subjects, **When** they select a subject and
   difficulty, **Then** the selected quiz rules and access requirement are clear
   before the quiz begins.
3. **Given** a subject and difficulty with enough published questions,
   **When** the learner begins an eligible quiz, **Then** the quiz contains the
   configured number of questions for that difficulty, using the P0 question
   bank.
4. **Given** the selected level has insufficient available questions,
   **When** the learner attempts to begin, **Then** the learner receives a clear
   unavailable message and is not shown a partial quiz as a complete one.

### User Story 2 - Create an account and sign in (Priority: P1)

A student can register with their name, email, and password and later sign in
with their account credentials.

**Why this priority**: Accounts support the P1 authenticated payment and
learner-specific score experience.

**Independent Test**: A reviewer registers a new account, signs in with its
credentials, and verifies that invalid or duplicate registration and invalid
sign-in produce a clear recoverable response.

**Acceptance Scenarios**:

1. **Given** a visitor with valid registration details, **When** they submit
   signup, **Then** an account is created and the visitor receives a clear
   success outcome.
2. **Given** an existing account, **When** its owner submits valid login
   credentials, **Then** the owner is signed in and can reach their learner
   area.
3. **Given** invalid or already-used account details, **When** signup or login
   is submitted, **Then** the request is rejected without disclosing sensitive
   account or credential data.

### User Story 3 - Pay to unlock a quiz (Priority: P1)

A student can use Paystack or Flutterwave to obtain access to a learning quiz;
the game is unlocked only after payment is verified.

**Why this priority**: Payment-based educational access is the P1 commercial
journey and must retain the product's no-betting/no-cash-out boundary.

**Independent Test**: In a provider test/sandbox environment, a reviewer checks
successful, failed, cancelled, and unverified payment outcomes and verifies that
only a confirmed payment grants access.

**Acceptance Scenarios**:

1. **Given** a learner requests quiz access, **When** payment is initialized,
   **Then** the learner receives the next step for the selected supported
   provider without exposing secret credentials.
2. **Given** a provider reports a valid successful test transaction, **When**
   verification completes, **Then** the corresponding quiz access is granted
   and the learner sees a clear confirmation.
3. **Given** a payment is failed, cancelled, repeated, or cannot be verified,
   **When** its outcome is processed, **Then** no paid access is granted and
   the learner receives a recoverable status.

### User Story 4 - Play a timed quiz and receive a score (Priority: P0)

A learner answers the selected subject and difficulty quiz before its per-question
timer expires, submits answers, and receives a result.

**Why this priority**: Timed play and scoring are the P0 core quiz experience.

**Independent Test**: A reviewer completes a quiz with known correct, incorrect,
and unanswered responses, including allowing a timer to expire, and compares
the result to the published rules.

**Acceptance Scenarios**:

1. **Given** an unlocked quiz at a selected difficulty, **When** it starts,
   **Then** it contains the configured question count and time limit.
2. **Given** an unanswered question, **When** its timer expires, **Then** the
   question is treated as unanswered and the learner can continue or complete
   the quiz according to the quiz flow.
3. **Given** submitted answers, **When** the quiz is scored, **Then** correct
   answers receive the configured points and incorrect or unanswered answers
   receive no correct-answer points.
4. **Given** a quiz has been submitted, **When** the learner requests the
   resulting record, **Then** the result corresponds to that completed attempt
   and cannot be changed by submitting the same attempt again.

### User Story 5 - Compare scores on a leaderboard (Priority: P2)

A learner can view eligible quiz scores in a leaderboard and understand the
context of the displayed ranking.

**Why this priority**: Leaderboards are a P2 engagement feature after the core
quiz and access journeys.

**Independent Test**: With multiple completed scores available, a reviewer can
open the leaderboard and confirm that displayed entries reflect eligible quiz
results and expose no private credentials.

**Acceptance Scenarios**:

1. **Given** completed eligible quiz scores, **When** a learner views the
   leaderboard, **Then** entries are displayed in score order with a clear
   ranking context.
2. **Given** there are no eligible scores, **When** the leaderboard is viewed,
   **Then** a useful empty state is shown rather than a misleading ranking.

### User Story 6 - Manage the question bank (Priority: P2)

An authorized administrator can view, add, edit, and remove questions used for
exam practice.

**Why this priority**: Administrative question CRUD is part of the requested P2
leaderboard/admin release.

**Independent Test**: An authorized reviewer creates a question, verifies it
appears in the bank, updates it, and removes it; an unauthorized reviewer cannot
perform administrative changes.

**Acceptance Scenarios**:

1. **Given** an authorized administrator, **When** they create a valid question,
   **Then** it is available with its subject, level, question text, options A–D,
   correct answer, explanation, and time limit.
2. **Given** a stored question, **When** an authorized administrator edits or
   deletes it, **Then** the bank reflects the change and provides a clear outcome.
3. **Given** missing, invalid, or inconsistent question data, **When** an
   administrator submits it, **Then** the change is rejected with actionable
   field-level feedback.
4. **Given** a non-administrator, **When** they request or submit a question-bank
   management action, **Then** access is denied and no question data is changed.

### User Story 7 - Review explanations and personal history (Priority: P3)

A learner can review a completed result, understand correct answers, and revisit
their prior scores and attempts from their account area.

**Why this priority**: Explanations and history are the requested P3 learning
reinforcement capabilities.

**Independent Test**: A reviewer completes a quiz containing questions with
explanations and later opens that result and their history to verify the feedback
and recorded score.

**Acceptance Scenarios**:

1. **Given** a completed quiz with explanations, **When** the learner reviews
   its result, **Then** each reviewed question shows the correct answer and
   available explanation.
2. **Given** a learner with prior completed attempts, **When** they view their
   dashboard/history, **Then** they can review their own recorded scores and
   attempts.
3. **Given** a learner requests another user's result or history, **When** the
   request is handled, **Then** private learner records are not disclosed.

### Edge Cases

- A selected subject/level has no questions or fewer eligible questions than the
  configured quiz size.
- A timer expires while a learner has not selected an answer, or while the
  learner's connection is interrupted.
- A learner submits an attempt more than once, reloads a result, or attempts to
  access a result belonging to another learner.
- Payment is pending, invalid, duplicated, cancelled, or has an inconsistent
  provider verification outcome.
- Registration uses a malformed or existing email; login uses incorrect details.
- An administrator submits an invalid correct-answer choice, incomplete options,
  or a negative/otherwise invalid time limit.
- A leaderboard or learner history contains no results.
- A requested page is viewed on a narrow phone viewport or at a large text size.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The product MUST present iBrainz as exam-practice learning for
  Nigerian students preparing for school and paramilitary recruitment exams.
- **FR-002**: The product MUST offer Biology, English, Mathematics, and
  Paramilitary subject areas and Easy, Intermediate, and Hard difficulty choices.
- **FR-003**: The quiz rules MUST use Easy: 10 questions, 30 seconds per question,
  and 100 points per correct answer; Intermediate: 15 questions, 20 seconds per
  question, and 200 points per correct answer; Hard: 20 questions, 15 seconds
  per question, and 300 points per correct answer. The P0 release MUST include
  an initial question bank, and a subject/level MUST be playable only when the
  bank contains enough questions for a complete quiz. The exact initial content
  volume remains an open product decision.
- **FR-004**: The product MUST provide signup and login using a learner's name,
  email, and password and MUST protect credential data.
- **FR-005**: The product MUST require valid quiz access before paid gameplay
  starts, support Paystack and Flutterwave payment journeys, and grant access
  only after successful payment verification.
- **FR-006**: Payment acceptance MUST be validated with provider test/sandbox
  credentials; secret credentials MUST NOT be exposed in source, rendered pages,
  or logs.
- **FR-007**: The product MUST provide a timed multiple-choice quiz and score
  correct, incorrect, unanswered, and expired questions according to FR-003.
- **FR-008**: The product MUST provide a result associated with a completed quiz
  attempt and prevent a repeated submission from changing an already completed
  attempt.
- **FR-009**: The product MUST support a leaderboard of eligible completed
  scores and a learner area for that learner's scores/history.
- **FR-010**: An authorized administrator MUST be able to create, read, update,
  and delete question-bank entries; non-administrators MUST NOT be able to make
  those changes.
- **FR-011**: A question MUST record subject, level, question text, options A–D,
  correctAnswer, explanation, and timeLimit. The correct answer MUST refer to
  one of the available options.
- **FR-012**: A user record MUST include name, email, hashed password,
  coins/credits, and scores. Password credentials MUST NOT be displayed as
  readable account data.
- **FR-013**: Results MUST show the learner's score and, when explanations are
  available, the correct answer and explanation for each reviewed question.
- **FR-014**: The required EJS page names MUST be `index.ejs`, `subjects.ejs`,
  `quiz.ejs`, `result.ejs`, `login.ejs`, `signup.ejs`, `admin.ejs`, and
  `dashboard.ejs`.
- **FR-015**: The product MUST retain the following exact method/path contract:
  `GET /`, `GET /subjects`, `GET /quiz/:subject/:level`, `POST /quiz/submit`,
  `GET /result/:id`, `POST /auth/signup`, `POST /auth/login`,
  `GET /admin/questions`, `POST /admin/questions`,
  `PUT /admin/questions/:id`, `DELETE /admin/questions/:id`,
  `POST /payment/initialize`, and `GET /payment/verify`.
- **FR-016**: Pages and controls MUST be usable on narrow mobile viewports, and
  dynamic values MUST be rendered safely using escaped output; untrusted content
  MUST NOT be rendered as raw HTML.
- **FR-017**: The approved application stack MUST remain Node.js JavaScript
  (ES modules), Express, EJS, npm, nodemon for development, vanilla JavaScript
  ES modules in the browser, and plain mobile-first CSS. Express responsibilities
  MUST remain separated across routes, controllers, services, data/models,
  middleware, configuration, and utilities.
- **FR-018**: iBrainz MUST remain an educational paid-access product; it MUST
  NOT provide peer-to-peer betting or cash-out winnings.
- **FR-019**: Manual acceptance MUST cover every route in FR-015, including
  applicable success, invalid-input, unauthenticated/unauthorized, and failure
  outcomes; it MUST separately verify quiz timer expiry/scoring, payment-to-game
  access in provider test mode, and affected mobile layouts.

### Constitutional Constraints

- No betting between learners and no cash-out winnings; payments unlock
  educational play only.
- Use only the approved stack and maintain the constitution's separation of
  request handling, services, data, views, and browser assets.
- EJS must use shared header, navbar, and footer partials, escaped output, and no
  inline JavaScript or template-side business logic.
- Keep all affected screens mobile-first and verify narrow phone viewports.
- Manually exercise every listed route. Record quiz timer/scoring checks and
  provider test-mode payment/access checks; do not describe manual checks as
  automated tests.
- Update the root `iBrainz-Spec.md` and this acceptance scope before implementing
  any product-level scope change.

### Key Entities *(include if feature involves data)*

- **User**: A learner or administrator account; includes name, email, hashed
  password, coins/credits, and scores.
- **Question**: An exam-practice item with subject, level, question text, options
  A–D, correctAnswer, explanation, and timeLimit.
- **Quiz attempt**: A learner's selected subject and level, presented questions,
  responses, completion state, score, and result.
- **Payment/access record**: A payment attempt and its provider verification
  outcome, associated with access granted or credits, without storing or exposing
  provider secrets.
- **Leaderboard entry**: A displayable representation of an eligible completed
  score; its ranking scope and tie-break rules remain to be decided.

### Assumptions and Open Decisions

- Email and password are the default account credentials because the product
  brief specifies a name, email, and hashed password.
- A learner receives no paid access for a pending, failed, cancelled, or
  unverified payment. The payment must be associated with the selected quiz
  access request.
- The product brief permits either paying per game or buying coins/credits; it
  does not decide which model (or whether both) V1 will use. Do not select or
  implement a purchase model until confirmed.
- Subject/difficulty question selection, question ordering, leaderboard scope
  and tie-breaking, and whether sign-in is required before browsing or payment
  remain unspecified. Preserve these as planning decisions rather than inventing
  product rules.
- `dashboard.ejs` and the leaderboard experience are requested, but no route
  for either was supplied. Confirm their navigation/route treatment before
  implementation without silently extending the required route contract.
- Administrative visibility of payment information appears in the existing
  product brief, but no page interaction or route was supplied. Confirm whether
  it belongs in this feature before implementation; the required route contract
  above is unchanged.
- Only questions with an available explanation can provide explanation text;
  the model includes an explanation field, but mandatory/optional status for
  legacy or incomplete questions is not otherwise specified.

### Required routes, pages, and manual acceptance coverage

The following inventory is the complete requested route set. Each route must be
manually exercised in its applicable context, with mobile checks on affected
rendered pages.

| Route | Manual acceptance focus |
|---|---|
| `GET /` | Homepage loads and offers clear subject/account entry points. |
| `GET /subjects` | Four subjects and difficulty choices are available. |
| `GET /quiz/:subject/:level` | Valid subject/level shows rules and enforces access; invalid or unavailable selection is handled clearly. |
| `POST /quiz/submit` | Valid completion scores once; invalid, expired, or repeated submission is safely handled. |
| `GET /result/:id` | Correct completed result is shown; missing or another learner's result is not disclosed. |
| `POST /auth/signup` | Valid registration succeeds; invalid/duplicate input is rejected safely. |
| `POST /auth/login` | Valid credentials sign in; invalid credentials are rejected safely. |
| `GET /admin/questions` | Authorized admin can view/manage questions; unauthorized access is denied. |
| `POST /admin/questions` | Valid question is created; invalid data and unauthorized request are rejected. |
| `PUT /admin/questions/:id` | Valid authorized edit is applied; invalid/missing question and unauthorized request are handled. |
| `DELETE /admin/questions/:id` | Authorized deletion is applied; missing question and unauthorized request are handled. |
| `POST /payment/initialize` | Test-mode initialization works without revealing secrets; invalid requests fail safely. |
| `GET /payment/verify` | Verified test payment grants the corresponding access; failed, pending, invalid, or repeated verification does not grant access. |

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: In a moderated first-use check, at least 90% of representative
  target learners can find a subject, choose a difficulty, and identify the
  required next step to start a quiz without assistance.
- **SC-002**: At least 95% of valid quiz attempts in acceptance checks produce
  the expected question count, per-level timer behavior, and score for known
  correct, incorrect, and unanswered responses.
- **SC-003**: All payment test cases in the acceptance suite grant access only
  after verified success; failed, pending, cancelled, duplicated, and invalid
  outcomes grant access in zero cases.
- **SC-004**: At least 90% of representative learners can complete signup/login
  and locate their own result/history without assistance.
- **SC-005**: 100% of required user interactions and their applicable success,
  failure, invalid-input, and permission outcomes have a recorded passing
  manual acceptance result before release.
- **SC-006**: At least 90% of representative learners can complete primary
  actions on a narrow phone viewport without a blocked control or horizontal
  scrolling.
- **SC-007**: In usability review, at least 90% of learners reviewing a completed
  result can identify their score and locate an available explanation for a
  missed question.
