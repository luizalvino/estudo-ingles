# greetings-farewells-practice Specification

## Purpose

Aula prática de saudações e despedidas, com aquecimento corrigido, quiz de registro, bloco de fala com coach e drill cronometrado.

## Requirements

### Requirement: Practice lesson is registered and ordered in blocks
The system SHALL register the practice lesson in the catalog and render it in three ordered blocks: warm-up, quiz, then speak-aloud.

#### Scenario: Student opens the practice lesson
- **WHEN** the student opens the practice lesson from the catalog
- **THEN** the system shows the intro followed by the warm-up block, the quiz block, and the speak-aloud block in that order

### Requirement: Warm-up block uses short auto-checked exercises
The system SHALL present short completion exercises for greetings and farewells with typed-answer checking.

#### Scenario: Student answers a warm-up exercise
- **WHEN** the student types an answer and submits it
- **THEN** the system immediately reports correct or incorrect with the explanation in Portuguese

### Requirement: Quiz block tests register and adequacy
The system SHALL present multiple-choice items asking which greeting, reply, farewell or email formula is most appropriate in a given situation, with immediate feedback.

#### Scenario: Student answers a quiz question
- **WHEN** the student selects an option
- **THEN** the system immediately marks it correct or incorrect and explains the register choice in Portuguese

### Requirement: Speak-aloud block feeds the speaking coach
The system SHALL provide a fala section with speaking prompts for greetings, replies, farewells and closings, and the coach server SHALL accept this practice lesson as a valid coach target.

#### Scenario: Student opens the coach
- **WHEN** the student opens the coach panel on the practice lesson
- **THEN** the panel lists the speak-aloud situations and sends the lesson id to the coach endpoint

#### Scenario: Student requests feedback
- **WHEN** the student writes an answer to a speak-aloud prompt and requests feedback
- **THEN** the coach returns feedback with an estimated level, corrections and a model answer

### Requirement: Practice lesson feeds the timed drill
The system SHALL provide enough timeable exercises in the warm-up and quiz for the timed drill to offer a complete session.

#### Scenario: Student starts the drill
- **WHEN** the student activates drill mode on the practice lesson
- **THEN** the system shows the first of the timeable questions with a full countdown
