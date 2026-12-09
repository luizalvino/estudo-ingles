# speech-dictation Specification

## Purpose

Ditado por voz nos campos de resposta do coach e do role-play: o navegador grava áudio, um endpoint configurável transcreve e o texto é anexado ao campo sem enviar a resposta automaticamente.

## Requirements

### Requirement: Dictation is available when configured
The system SHALL offer a dictation control in the Coach de fala and role-play answer fields when the browser can record audio and the server reports transcription as available, and SHALL keep the fields usable for typing otherwise.

#### Scenario: Transcription is available
- **WHEN** the student opens the coach or the role-play and the server reports dictation as available
- **THEN** the answer field shows a dictation control

#### Scenario: Transcription is not configured
- **WHEN** the server reports dictation as unavailable or the browser cannot record audio
- **THEN** the dictation control is disabled with a short explanation and typing continues to work

### Requirement: Audio is transcribed through a configurable endpoint
The system SHALL record audio in the browser, send it to a configurable transcription endpoint, and use the returned text. The default endpoint SHALL keep audio on the local machine.

#### Scenario: Local transcription
- **WHEN** the student finishes a recording with the default endpoint
- **THEN** the audio goes to the local server and the returned text is added to the field

#### Scenario: Endpoint replaced by a Worker
- **WHEN** a remote transcription endpoint is configured
- **THEN** the client sends the audio there and uses the same text response without other client changes

### Requirement: Dictation appends recognized text without submitting
The system SHALL append the transcribed text to the current field value, preserve text already typed, and SHALL NOT submit the answer automatically.

#### Scenario: Student dictates into a filled field
- **WHEN** the student records speech with text already in the field
- **THEN** the transcribed text is appended after the existing text with a separating space

#### Scenario: Student finishes dictating
- **WHEN** the transcription returns
- **THEN** the text stays in the field and the student still activates the normal submit action

### Requirement: Student controls dictation and sees its status
The system SHALL let the student start and stop recording, SHALL show recording and transcription states, and SHALL disable dictation while a coach or role-play request is pending.

#### Scenario: Student starts recording
- **WHEN** the student activates the dictation control
- **THEN** the control indicates that it is recording and the student can speak

#### Scenario: Student stops recording
- **WHEN** the student activates the control again
- **THEN** recording stops, transcription starts, and the control indicates that it is processing

#### Scenario: A request is pending
- **WHEN** the coach or role-play is waiting for a provider response
- **THEN** the dictation control is disabled until the request finishes

### Requirement: Dictation errors degrade safely
The system SHALL show a short error when recording or transcription fails, SHALL preserve the text already in the field, and SHALL let the student retry or continue typing.

#### Scenario: Microphone permission is denied
- **WHEN** the browser denies microphone access
- **THEN** the system explains that permission is needed and keeps the field editable

#### Scenario: No audio or transcription failure
- **WHEN** the recording is empty or the transcription endpoint fails or times out
- **THEN** the system shows a short error and the student can retry or type

### Requirement: Dictation does not persist audio
The system SHALL NOT store audio in the browser or in application storage, SHALL delete temporary audio files after transcription, and SHALL send audio only to the configured transcription endpoint.

#### Scenario: Student uses local dictation
- **WHEN** the local endpoint transcribes an answer
- **THEN** the temporary audio is deleted and no audio remains in the app or browser storage

#### Scenario: Student checks privacy information
- **WHEN** the student reads the coach interface or the README
- **THEN** the system states where the audio is sent and that the local default does not send it to an external service
