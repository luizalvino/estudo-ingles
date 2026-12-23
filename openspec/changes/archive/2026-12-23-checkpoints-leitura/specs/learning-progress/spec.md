# Spec Delta

## Purpose

Progresso de estudo local por aula: visita, conclusão explícita, checkpoints de leitura por seção, resultado do último drill e estado dos exercícios, guardados apenas no navegador para orientar o próximo passo sem criar contas nem enviar dados ao servidor.

## MODIFIED Requirements

### Requirement: Progress is stored only in the browser
The system SHALL persist lesson progress in the browser's local storage and SHALL NOT send it to the coach server or include it in provider requests.

#### Scenario: Student studies a lesson
- **WHEN** the student opens, completes, marks a section as read, drills, answers, or reveals an exercise in a lesson
- **THEN** the progress is written locally and no progress data is sent over the network

### Requirement: Progress survives reloads and degrades safely
The system SHALL restore saved progress after a page reload and SHALL keep lessons usable when local storage is unavailable or contains invalid data.

#### Scenario: Student reloads the catalog
- **WHEN** the student reloads the page
- **THEN** completed lessons, last visited lesson, last drill results, exercise states, and reading checkpoints are restored

#### Scenario: Local storage is unavailable
- **WHEN** the browser blocks local storage or the stored value is invalid
- **THEN** the system continues without progress, does not crash, and lessons remain usable

## ADDED Requirements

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
