# Spec Delta

## MODIFIED Requirements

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

## ADDED Requirements

### Requirement: Role-play can run with a study focus
The system SHALL accept an optional study focus when a role-play session starts, pass it to the coach as data, and use it to create opportunities to practice without correcting mid-conversation.

#### Scenario: Student practices a saved focus
- **WHEN** the role-play starts from the saved focus
- **THEN** the session shows the focus and the coach uses it as context while staying in character

#### Scenario: Normal role-play start
- **WHEN** the role-play starts without a focus
- **THEN** the session behaves as before, with no focus context
