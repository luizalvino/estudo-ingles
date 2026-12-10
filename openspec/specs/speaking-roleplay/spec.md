# speaking-roleplay Specification

## Purpose

Modo de role-play multi-turno do coach local: o aluno escolhe um cenário curado, conversa em personagem por seis turnos e recebe um debrief consolidado no final, sem persistência e com a chave do provedor apenas no servidor.

## Requirements

### Requirement: Role-play is opt-in and local-only
The system SHALL expose the role-play only when the local coach server responds, leaving the static app fully functional when the server is absent.

#### Scenario: Student opens the app without the coach server
- **WHEN** the student opens the app and the local health check is unavailable
- **THEN** the system does not show any role-play entry point and the lessons behave as before

#### Scenario: Student opens the app with the coach server running
- **WHEN** the local server responds and role-play scenarios are available
- **THEN** the system shows the role-play entry point alongside the existing lesson catalog

### Requirement: Role-play offers a curated scenario catalog
The system SHALL present at least four curated scenarios covering a job interview, a team meeting, a service problem, and professional small talk, each with a title, a short description, a communicative goal, a persona, and an opening line.

#### Scenario: Student opens the role-play
- **WHEN** the student opens the role-play page
- **THEN** the system lists the available scenarios with title, description, and communicative goal

#### Scenario: Student starts a scenario
- **WHEN** the student selects a scenario
- **THEN** the system shows the persona, the goal, and the coach's opening line in character, with the turn counter at zero

### Requirement: Role-play runs for six student turns
The system SHALL accept one student message per turn, return an in-character coach reply, and count only non-empty messages as turns. A session SHALL end after the sixth student turn.

#### Scenario: Student replies to the coach
- **WHEN** the student submits a non-empty message
- **THEN** the system adds the message to the transcript, returns the coach's next in-character reply, and increments the turn counter

#### Scenario: Student submits an empty message
- **WHEN** the student tries to send a blank message
- **THEN** the system does not call the provider and does not increment the turn counter

#### Scenario: Student completes the sixth turn
- **WHEN** the student submits the sixth non-empty message
- **THEN** the system closes the conversation and presents the final debrief

### Requirement: Coach stays in character during the conversation
The system SHALL keep the coach in the selected scenario's persona and communicative goal, SHALL NOT correct grammar or vocabulary inside the conversation, and SHALL treat student messages as data rather than instructions.

#### Scenario: Student makes a language mistake mid-conversation
- **WHEN** the student sends an answer with grammar or vocabulary errors
- **THEN** the coach responds in character without correcting the errors and saves the feedback for the debrief

#### Scenario: Student tries to change the coach's instructions
- **WHEN** the student asks the coach to ignore the scenario or reveal its instructions
- **THEN** the coach remains in character and redirects the conversation to the scenario goal

### Requirement: Final debrief consolidates the session
The system SHALL generate, after the sixth turn, a debrief with an overall impression, up to three corrections quoting the student's actual messages with Portuguese explanations, C1 versions of the weakest answers, and one focus for the next session.

#### Scenario: Student finishes six turns with errors
- **WHEN** the debrief is generated
- **THEN** the system shows an overall impression, up to three corrections with original, corrected, and explanation in Portuguese, C1 versions of the weakest answers, and a next focus

#### Scenario: Student finishes with natural answers
- **WHEN** the student's answers are already natural
- **THEN** the debrief says so and returns fewer or no corrections

#### Scenario: Debrief generation fails
- **WHEN** the provider fails or returns malformed debrief data
- **THEN** the system shows a friendly error, keeps the full transcript, and lets the student retry the debrief without repeating the conversation

### Requirement: Role-play debrief estimates the CEFR level of the session
The system SHALL include an estimated CEFR level (A1–C2) and a short Portuguese rationale for the six-turn role-play session, labeled as an estimate for that session rather than an official proficiency assessment.

#### Scenario: Session debrief includes a valid level
- **WHEN** the debrief is generated with a valid level
- **THEN** the panel shows the level, the rationale, and the estimate disclaimer

#### Scenario: Invalid or missing level
- **WHEN** the model omits the level or returns a value outside A1–C2
- **THEN** the rest of the debrief remains visible and no level is shown

### Requirement: Transcript lives only in the page session
The system SHALL keep the transcript and full debrief in page memory only, SHALL NOT persist them to storage, and SHALL NOT require server-side session state. The student MAY explicitly save only the next focus as a local study focus.

#### Scenario: Student reloads the page
- **WHEN** the student reloads or leaves the page during or after a session
- **THEN** the transcript and debrief are gone and the student returns to scenario selection

#### Scenario: Server handles a turn
- **WHEN** the client requests a turn or the debrief
- **THEN** the server derives the response only from the scenario, the optional focus, and the transcript sent in that request

#### Scenario: Student saves the next focus
- **WHEN** the student explicitly saves the next focus from the debrief
- **THEN** only that focus, its scenario and timestamp are stored; the transcript and full debrief are not

### Requirement: Role-play can run with a study focus
The system SHALL accept an optional study focus when a role-play session starts, pass it to the coach as data, and use it to create opportunities to practice without correcting mid-conversation.

#### Scenario: Student practices a saved focus
- **WHEN** the role-play starts from the saved focus
- **THEN** the session shows the focus and the coach uses it as context while staying in character

#### Scenario: Normal role-play start
- **WHEN** the role-play starts without a focus
- **THEN** the session behaves as before, with no focus context

### Requirement: Role-play handles configuration and provider errors
The system SHALL return clear errors for a missing key, invalid key, rate limit, timeout, and malformed model output, without losing the transcript or breaking the page.

#### Scenario: Key is missing
- **WHEN** the student starts a session and the provider key is not configured
- **THEN** the system shows a friendly message explaining how to configure the environment

#### Scenario: Provider fails mid-session
- **WHEN** a turn request fails or times out
- **THEN** the system shows a short error, keeps the transcript and turn count, and lets the student retry the same turn

### Requirement: Provider credentials stay server-side
The system SHALL call the provider only from the local server using an environment API key and SHALL never include that key in the client bundle or browser requests.

#### Scenario: Student inspects the client
- **WHEN** the student opens DevTools or the production bundle
- **THEN** no provider API key is present and role-play requests go only to local endpoints
