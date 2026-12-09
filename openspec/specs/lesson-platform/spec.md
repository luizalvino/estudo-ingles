# lesson-platform Specification

## Purpose

Base do sistema de aulas de inglês: catálogo, shell de página e navegação extensível para N aulas futuras.

## Requirements

### Requirement: Lesson catalog lists available lessons
The system SHALL render a catalog organized into study tracks, each containing units that pair a theory lesson with a practice lesson, with title, description, unit status, and links to both lessons.

#### Scenario: User opens the catalog
- **WHEN** the user opens the home/catalog page
- **THEN** the system shows the three study tracks and their units, and every registered lesson remains reachable

#### Scenario: User opens a unit
- **WHEN** the user chooses the theory or practice action of a unit
- **THEN** the system opens the matching lesson for that topic

### Requirement: Catalog shows progress and the next step
The system SHALL show the number of completed lessons, the status of each unit (not started, in progress, or completed), a continue action for the last visited lesson, and the last drill result when available.

#### Scenario: First visit
- **WHEN** the student opens the catalog without saved progress
- **THEN** the system shows zero completed lessons, all units not started, and a start action for the first unit

#### Scenario: Returning student
- **WHEN** the student opens the catalog with saved progress
- **THEN** the system shows the completed count, per-unit status, and a continue action for the last visited lesson

#### Scenario: Unit with completed theory and practice
- **WHEN** both lessons of a unit are completed
- **THEN** the unit is shown as completed and the track progress reflects it

### Requirement: Catalog integrates the speaking coach module
The system SHALL show the role-play module inside the Conversation track when the local coach server responds with role-play support, and SHALL omit it when the server is unavailable.

#### Scenario: Coach is available
- **WHEN** the local coach server responds with role-play support
- **THEN** the Conversation track shows the role-play module with a link to scenario selection

#### Scenario: Static build
- **WHEN** the app runs without the local coach server
- **THEN** the role-play module is not shown and the catalog remains usable

### Requirement: Lesson page renders shell with navigation
The system SHALL render each lesson inside a shared shell showing the lesson title, its content sections, and navigation to the other lessons.

#### Scenario: User opens a lesson
- **WHEN** the user opens a lesson page
- **THEN** the system shows the lesson title, its sections in order, and links to return to the catalog and to move between lessons

### Requirement: New lessons register without shell changes
The system SHALL add a new lesson to the catalog and its track from a lesson registry entry, a content file, and a track membership entry, with no changes to the shell.

#### Scenario: Author adds a future lesson
- **WHEN** an author adds a registry entry, a content file, and a track membership
- **THEN** the catalog and lesson navigation include the new lesson in the correct unit with no shell modification

### Requirement: Interface and content in Portuguese
The system SHALL present navigation, labels, and lesson content in Brazilian Portuguese.

#### Scenario: User browses the system
- **WHEN** the user navigates the catalog or a lesson
- **THEN** all labels, instructions, and explanations are shown in Brazilian Portuguese
