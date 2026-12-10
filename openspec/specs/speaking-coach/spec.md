# speaking-coach Specification

## Purpose

Coach opcional de produção falada para o aluno B2→C1: recebe o que ele diria, devolve uma versão C1, correções explicadas e uma pergunta de follow-up, com a chave do provedor protegida em um proxy local.

## Requirements

### Requirement: Coach is opt-in and local-only
The system SHALL show the coach control only when the local coach server responds, leaving the static app fully functional when the server is absent.

#### Scenario: Student opens a lesson without the coach server
- **WHEN** the student opens a lesson and `/api/health` is unavailable
- **THEN** the system does not show the coach control and the lesson behaves as before

#### Scenario: Student opens a lesson with the coach server running
- **WHEN** the local server responds and the lesson has a speaking block
- **THEN** the system shows the coach control alongside the drill control

### Requirement: Coach gives one-shot structured feedback
The system SHALL accept a speaking prompt and the student's answer, and return a natural C1 version, at most two corrections with Portuguese explanations, and one follow-up question.

#### Scenario: Student submits an answer
- **WHEN** the student submits an answer to a speaking prompt
- **THEN** the system shows the C1 version, up to two corrections, and a follow-up question

#### Scenario: Answer is already natural
- **WHEN** the model judges the answer natural
- **THEN** the system says so and returns no corrections

### Requirement: Coach estimates the CEFR level of the answer
The system SHALL include an estimated CEFR level (A1–C2) and a short Portuguese rationale for the submitted answer, labeled as an estimate for that response rather than an official proficiency assessment.

#### Scenario: Student submits an answer
- **WHEN** the coach returns feedback with a valid level
- **THEN** the panel shows the level, the rationale, and the estimate disclaimer

#### Scenario: Short answer
- **WHEN** the submitted answer is shorter than about 30 words
- **THEN** the panel indicates that the estimate is based on a short sample

#### Scenario: Invalid or missing level
- **WHEN** the model omits the level or returns a value outside A1–C2
- **THEN** the rest of the feedback remains visible and no level is shown

### Requirement: Provider credentials stay server-side
The system SHALL call the provider only from the local server using an environment API key and SHALL never include that key in the client bundle or browser requests.

#### Scenario: Student inspects the client
- **WHEN** the student opens DevTools or the production bundle
- **THEN** no provider API key is present and requests go only to the local `/api/coach` endpoint

### Requirement: Coach handles missing configuration and provider errors
The system SHALL return clear errors for a missing key, invalid key, rate limit, timeout, and malformed model output, without breaking the lesson.

#### Scenario: Key is missing
- **WHEN** the student submits an answer and `OPENCODE_API_KEY` is not configured
- **THEN** the system shows a friendly message explaining how to configure the environment

#### Scenario: Provider is unavailable
- **WHEN** the provider returns an error or times out
- **THEN** the system shows a short error and keeps the student's text so they can retry

### Requirement: Coach does not persist student answers
The system SHALL not store prompts, answers, or feedback beyond the current page session.

#### Scenario: Student closes the coach
- **WHEN** the student closes the coach or reloads the page
- **THEN** the previous answer and feedback are not restored

### Requirement: Coach is scoped to speaking lessons
The system SHALL only offer the coach on lessons that contain a speaking block and SHALL validate the lesson on the server.

#### Scenario: Lesson has no speaking block
- **WHEN** the student opens a grammar or practice lesson without speaking prompts
- **THEN** the system does not show the coach control
