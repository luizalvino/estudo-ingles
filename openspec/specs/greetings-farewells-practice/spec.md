# greetings-farewells-practice Specification

## Purpose

Aula prática C1 de saudações e despedidas, com aquecimento corrigido, quiz de registro com distratores plausíveis, bloco de fala com coach e drill cronometrado.

## Requirements

### Requirement: Practice lesson is registered and ordered in blocks
The system SHALL register the practice lesson in the catalog and render it in three ordered blocks: warm-up, quiz, then speak-aloud.

#### Scenario: Student opens the practice lesson
- **WHEN** the student opens the practice lesson from the catalog
- **THEN** the system shows the intro followed by the warm-up block, the quiz block, and the speak-aloud block in that order

### Requirement: Warm-up block uses short auto-checked exercises
The system SHALL present completion exercises for C1 expressions (leave-taking, follow-up emails, contact promises) with typed-answer checking.

#### Scenario: Student answers a warm-up exercise
- **WHEN** the student types an answer and submits it
- **THEN** the system immediately reports correct or incorrect with the explanation in Portuguese

### Requirement: Quiz block tests register and adequacy with plausible distractors
The system SHALL present multiple-choice items asking which greeting, small-talk reply, closing or email formula is most natural in a given situation, balancing the correct index across options and using plausible near-miss distractors.

#### Scenario: Student answers a quiz question
- **WHEN** the student selects an option
- **THEN** the system immediately marks it correct or incorrect and explains the register choice in Portuguese

### Requirement: Speak-aloud block feeds the speaking coach with multi-sentence prompts
The system SHALL provide a fala section with speaking situations requiring two or three sentences that combine greeting, small talk, closing or email moves, and the coach server SHALL accept this practice lesson as a valid coach target.

#### Scenario: Student opens the coach
- **WHEN** the student opens the coach panel on the practice lesson
- **THEN** the panel lists the multi-sentence speaking situations and sends the lesson id to the coach endpoint

#### Scenario: Student requests feedback
- **WHEN** the student writes an answer to a speak-aloud prompt and requests feedback
- **THEN** the coach returns feedback with an estimated level, corrections and a model answer

### Requirement: Practice lesson feeds the timed drill
The system SHALL provide enough timeable exercises in the warm-up and quiz for the timed drill to offer a complete session.

#### Scenario: Student starts the drill
- **WHEN** the student activates drill mode on the practice lesson
- **THEN** the system shows the first of the timeable questions with a full countdown
