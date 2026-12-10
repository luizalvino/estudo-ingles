# Spec Delta

## ADDED Requirements

### Requirement: Role-play debrief estimates the CEFR level of the session
The system SHALL include an estimated CEFR level (A1–C2) and a short Portuguese rationale for the six-turn role-play session, labeled as an estimate for that session rather than an official proficiency assessment.

#### Scenario: Session debrief includes a valid level
- **WHEN** the debrief is generated with a valid level
- **THEN** the panel shows the level, the rationale, and the estimate disclaimer

#### Scenario: Invalid or missing level
- **WHEN** the model omits the level or returns a value outside A1–C2
- **THEN** the rest of the debrief remains visible and no level is shown
