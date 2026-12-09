# study-focus Specification

## Purpose

Foco de estudo local extraído do debrief do role-play: o aluno pode salvar explicitamente o próximo foco, vê-lo no catálogo e iniciar o cenário de origem com esse foco, sem persistir o transcript.

## Requirements

### Requirement: Next focus can be saved explicitly
The system SHALL let the student save the next focus from a role-play debrief through an explicit action, storing only the focus text, the source scenario, and a timestamp.

#### Scenario: Student saves the focus
- **WHEN** the student activates “Salvar como foco atual” in the debrief
- **THEN** the focus text, scenario, and timestamp are stored locally

#### Scenario: Debrief is not saved automatically
- **WHEN** the debrief is generated without the student saving the focus
- **THEN** no focus is written to storage

### Requirement: Catalog shows the current focus
The system SHALL show the saved focus in the catalog with its source scenario, a practice action, and a clear action.

#### Scenario: Student returns to the catalog
- **WHEN** the student opens the catalog with a saved focus
- **THEN** the catalog shows the focus text, its scenario, and the practice/clear actions

#### Scenario: Student clears the focus
- **WHEN** the student activates “Limpar foco”
- **THEN** the focus is removed from storage and the catalog card disappears

### Requirement: Saved focus can start a practice session
The system SHALL start the scenario associated with the saved focus when the student chooses to practice it, and SHALL pass the focus to the coach as context for that session.

#### Scenario: Student practices the focus
- **WHEN** the student activates “Praticar com foco”
- **THEN** the role-play starts the same scenario with the focus shown and available to the coach

### Requirement: Focus storage is local and reversible
The system SHALL store the focus only in the browser’s local storage, restore it after a reload, and keep the catalog usable when storage is unavailable or invalid.

#### Scenario: Student reloads the catalog
- **WHEN** the student reloads the page with a saved focus
- **THEN** the focus is restored and shown again

#### Scenario: Local storage is unavailable
- **WHEN** the browser blocks local storage or the stored value is invalid
- **THEN** the system continues without a focus, does not crash, and the catalog remains usable

### Requirement: Saving a focus does not persist the debrief
The system SHALL NOT store the transcript, the debrief summary, corrections, rewrites, or coach replies as part of the saved focus.

#### Scenario: Student saves a focus
- **WHEN** only the focus is saved
- **THEN** the transcript and the rest of the debrief remain absent from storage
