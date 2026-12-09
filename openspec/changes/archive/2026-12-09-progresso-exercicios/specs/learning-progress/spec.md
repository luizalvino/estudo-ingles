# Spec Delta

## MODIFIED Requirements

### Requirement: Progress is stored only in the browser
The system SHALL persist lesson progress in the browser's local storage and SHALL NOT send it to the coach server or include it in provider requests.

#### Scenario: Student studies a lesson
- **WHEN** the student opens, completes, drills, answers, or reveals an exercise in a lesson
- **THEN** the progress is written locally and no progress data is sent over the network

### Requirement: Progress survives reloads and degrades safely
The system SHALL restore saved progress after a page reload and SHALL keep lessons usable when local storage is unavailable or contains invalid data.

#### Scenario: Student reloads the catalog
- **WHEN** the student reloads the page
- **THEN** completed lessons, last visited lesson, last drill results, and exercise states are restored

#### Scenario: Local storage is unavailable
- **WHEN** the browser blocks local storage or the stored value is invalid
- **THEN** the system continues without progress, does not crash, and lessons remain usable

## ADDED Requirements

### Requirement: Exercise state is remembered per lesson
The system SHALL persist the latest state of each exercise in a lesson — the result and typed answer or selected option for graded exercises, and whether a reveal-only answer is open — and SHALL restore that state when the student returns to the lesson.

#### Scenario: Student returns to a lesson with answered exercises
- **WHEN** the student reopens a lesson after answering a graded exercise
- **THEN** the exercise shows the saved answer or option together with its correction and explanation

#### Scenario: Student submits a new answer
- **WHEN** the student submits a new answer for an exercise that already has a saved result
- **THEN** the new result replaces the previous one for that exercise

#### Scenario: Incorrect typed answer is retried
- **WHEN** a saved typed exercise is incorrect and the student edits the answer
- **THEN** the exercise returns to the answering state and accepts a new submission

#### Scenario: Incorrect quiz answer is retried
- **WHEN** a saved quiz exercise is incorrect and the student selects another option
- **THEN** the new option replaces the saved result and the exercise shows the new correction

#### Scenario: Student reveals an answer
- **WHEN** the student reveals the answer of a reveal-only exercise
- **THEN** the revealed state is saved and the answer is shown again when the student returns

#### Scenario: Student hides a revealed answer
- **WHEN** the student hides a reveal-only answer that was already revealed
- **THEN** the exercise stays counted as completed and the answer is restored hidden when the student returns

#### Scenario: Lesson content changes
- **WHEN** a saved exercise state no longer belongs to a current exercise in the lesson
- **THEN** the system ignores that record and keeps the lesson usable

### Requirement: Lesson shows exercise progress
The system SHALL show, for lessons with exercises, how many exercises have a saved state — answered or revealed — and, when the lesson has graded exercises, how many are correct.

#### Scenario: Student answers or reveals an exercise
- **WHEN** the student submits an answer or reveals a reveal-only answer in a lesson
- **THEN** the lesson summary updates the completed count and, when applicable, the correct count

#### Scenario: Student hides a revealed answer
- **WHEN** the student hides a reveal-only answer
- **THEN** the lesson summary keeps that exercise counted as completed

#### Scenario: Student reopens the lesson
- **WHEN** the student returns to a lesson with saved exercise state
- **THEN** the lesson summary reflects the saved states
