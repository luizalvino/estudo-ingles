# Spec Delta

## MODIFIED Requirements

### Requirement: Progress is stored only in the browser
The system SHALL persist lesson progress in the browser's local storage and SHALL NOT send it to the coach server or include it in provider requests.

#### Scenario: Student studies a lesson
- **WHEN** the student opens, completes, drills, or answers an exercise in a lesson
- **THEN** the progress is written locally and no progress data is sent over the network

## ADDED Requirements

### Requirement: Exercise answers are remembered per lesson
The system SHALL persist the latest result of each graded exercise in a lesson, together with the typed answer or the selected option, and SHALL restore that state when the student returns to the lesson.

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

#### Scenario: Reveal-only exercise
- **WHEN** the student reveals the answer of an exercise that is not graded
- **THEN** no exercise result is recorded

#### Scenario: Lesson content changes
- **WHEN** a saved answer no longer belongs to a current exercise in the lesson
- **THEN** the system ignores that record and keeps the lesson usable

### Requirement: Lesson shows exercise progress
The system SHALL show, for lessons with graded exercises, how many exercises have a saved answer and how many of those are correct.

#### Scenario: Student answers an exercise
- **WHEN** the student submits an answer in a lesson
- **THEN** the lesson summary updates the answered and correct counts

#### Scenario: Student reopens the lesson
- **WHEN** the student returns to a lesson with saved exercise answers
- **THEN** the lesson summary reflects the saved answers
