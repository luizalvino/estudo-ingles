# learning-progress Specification

## Purpose

Progresso de estudo local por aula: visita, conclusão explícita e resultado do último drill, guardados apenas no navegador para orientar o próximo passo sem criar contas nem enviar dados ao servidor.

## Requirements

### Requirement: Progress is stored only in the browser
The system SHALL persist lesson progress in the browser's local storage and SHALL NOT send it to the coach server or include it in provider requests.

#### Scenario: Student studies a lesson
- **WHEN** the student opens, completes, or drills a lesson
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

### Requirement: Progress survives reloads and degrades safely
The system SHALL restore saved progress after a page reload and SHALL keep lessons usable when local storage is unavailable or contains invalid data.

#### Scenario: Student reloads the catalog
- **WHEN** the student reloads the page
- **THEN** completed lessons, last visited lesson, and last drill results are restored

#### Scenario: Local storage is unavailable
- **WHEN** the browser blocks local storage or the stored value is invalid
- **THEN** the system continues without progress, does not crash, and lessons remain usable
