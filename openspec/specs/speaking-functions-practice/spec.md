# speaking-functions-practice Specification

## Purpose

Aula prática das funções de fala C1, com quiz de adequação, bloco de fala autoavaliado e drill cronometrado.

## Requirements

### Requirement: Practice lesson is registered and ordered in blocks
The system SHALL register the practice lesson in the catalog and render it in three ordered blocks: warm-up, quiz, then speak-aloud.

#### Scenario: Student opens the practice lesson
- **WHEN** the student opens the practice lesson from the catalog
- **THEN** the system shows the intro followed by the warm-up block, the quiz block, and the speak-aloud block in that order

### Requirement: Warm-up block uses short auto-checked exercises
The system SHALL present short completion exercises for functional phrases with typed-answer checking.

#### Scenario: Student answers a warm-up exercise
- **WHEN** the student types an answer and submits it
- **THEN** the system immediately reports correct or incorrect with the explanation in Portuguese

### Requirement: Quiz block tests functional adequacy
The system SHALL present multiple-choice items asking which response is the most appropriate or polite in a given speaking situation, with immediate feedback.

#### Scenario: Student answers a quiz question
- **WHEN** the student selects an option
- **THEN** the system immediately marks it correct or incorrect and explains the functional choice in Portuguese

### Requirement: Speak-aloud block self-assesses with model answers
The system SHALL present speaking prompts for real conversational moves, then reveal a model answer with a brief explanation, without microphone or automatic scoring.

#### Scenario: Student practices speaking
- **WHEN** the student reads a speaking prompt and requests the model
- **THEN** the system reveals a natural model answer and the function used, leaving the self-assessment to the student

### Requirement: Practice lesson feeds the timed drill
The system SHALL provide enough timeable exercises in the warm-up and quiz for the timed drill to offer a complete session.

#### Scenario: Student starts the drill
- **WHEN** the student activates drill mode on the practice lesson
- **THEN** the system shows the first of the timeable questions with a full countdown
