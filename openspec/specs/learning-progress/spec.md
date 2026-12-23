# learning-progress Specification

## Purpose

Progresso de estudo local por aula: visita, conclusão explícita, checkpoints de leitura por seção, resultado do último drill e estado dos exercícios, guardados apenas no navegador para orientar o próximo passo sem criar contas nem enviar dados ao servidor.

## Requirements

### Requirement: Progress is stored only in the browser
The system SHALL persist lesson progress in the browser's local storage and SHALL NOT send it to the coach server or include it in provider requests.

#### Scenario: Student studies a lesson
- **WHEN** the student opens, completes, marks a section as read, drills, answers, or reveals an exercise in a lesson
- **THEN** the progress is written locally and no progress data is sent over the network

### Requirement: Lesson visits update the last visited lesson
The system SHALL record a lesson as visited when the student opens it and SHALL keep it as the last visited lesson for the continue action.

#### Scenario: Student opens a lesson
- **WHEN** the student opens a lesson page
- **THEN** the system marks that lesson as visited and updates the last visited lesson

#### Scenario: Student returns to the catalog
- **WHEN** the student opens the catalog after visiting a lesson
- **THEN** the catalog can offer to continue that lesson

### Requirement: Completion is explicit and reversible
The system SHALL let the student mark a visited lesson as completed and unmark it, and SHALL derive "in progress" as visited but not completed.

#### Scenario: Student marks a lesson complete
- **WHEN** the student activates the completion control on a lesson
- **THEN** the lesson becomes completed in the catalog

#### Scenario: Student unmarks a completed lesson
- **WHEN** the student activates the completion control again
- **THEN** the lesson returns to in progress and the completed count decreases

### Requirement: Drill results are recorded per lesson
The system SHALL record the correct, incorrect, timeout, and total counts of the last completed drill for each practice lesson.

#### Scenario: Student finishes a drill
- **WHEN** the student reaches the drill summary
- **THEN** the system stores the counts for that lesson and the catalog can show the last result

#### Scenario: Student repeats a drill
- **WHEN** the student finishes the same drill again
- **THEN** the new result replaces the previous result for that lesson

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

### Requirement: Reading checkpoints are shown at the end of each section and remembered per lesson
The system SHALL show a reading checkpoint at the end of every lesson section, after its content and exercises, SHALL let the student toggle the section between read and not read, SHALL display how many sections are marked as read in the lesson, SHALL persist those checkpoints per lesson in the browser alongside exercise progress without changing lesson completion, and SHALL restore them when the lesson is reopened.

#### Scenario: Student finishes a section and marks it as read
- **WHEN** the student activates the reading checkpoint shown at the end of a section
- **THEN** the section is stored as read for that lesson, the checkpoint shows the read state, and the lesson reading summary updates

#### Scenario: Student unmarks a section as read
- **WHEN** the student activates the same section's checkpoint again
- **THEN** the section is removed from the saved checkpoints, the checkpoint returns to not read, and the reading summary updates

#### Scenario: Student reopens the lesson or reloads the page
- **WHEN** the student returns to a lesson with saved reading checkpoints
- **THEN** the marked sections show as read and the reading summary reflects them

#### Scenario: Reading checkpoints do not complete the lesson
- **WHEN** the student marks sections as read without activating the lesson completion control
- **THEN** the lesson remains in progress and is not counted as completed

#### Scenario: Section list changes
- **WHEN** a saved reading checkpoint no longer matches a current section id
- **THEN** the system ignores that record and keeps the lesson usable

#### Scenario: Local storage is unavailable or invalid
- **WHEN** the browser blocks local storage or the saved checkpoints are corrupt
- **THEN** the system continues without reading progress, does not crash, and lessons remain usable

### Requirement: Progress survives reloads and degrades safely
The system SHALL restore saved progress after a page reload and SHALL keep lessons usable when local storage is unavailable or contains invalid data.

#### Scenario: Student reloads the catalog
- **WHEN** the student reloads the page
- **THEN** completed lessons, last visited lesson, last drill results, exercise states, and reading checkpoints are restored

#### Scenario: Local storage is unavailable
- **WHEN** the browser blocks local storage or the stored value is invalid
- **THEN** the system continues without progress, does not crash, and lessons remain usable
