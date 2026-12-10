# Spec Delta

## ADDED Requirements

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
