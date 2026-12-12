---
order: 1
title: Kin
summary: A personal AI agent for iPhone that talks first. It asks for your day in the morning and holds you to it by evening.
status: In development
year: "2026"
figure: kin
layout: phone
demo: A native iOS personal agent built with SwiftUI. Implements its own LLM tool-calling loop, persistent memory, voice interaction and native integrations with Calendar and Reminders. Supports both direct model access and self-hosted Hermes agents.
story:
  problem: Assistants wait to be asked. The things I meant to do slipped because nothing came back to ask about them.
  built: A native SwiftUI agent you talk to. It remembers what you tell it, turns promises into commitments, puts them in your calendar and reminders, and checks in on its own.
  hard: Making voice feel like a conversation. Replies stream sentence by sentence into on-device speech, you can interrupt, and every turn is timed stage by stage so I know where the seconds go.
  result: It talks, listens and acts end to end on the phone, with eleven tools, speech on device and 55 tests. Next is a full day of real use, then TestFlight.
stack: [Swift, SwiftUI, EventKit, AlarmKit, App Intents, WidgetKit, ActivityKit, sherpa-onnx, OpenRouter]
media:
  - file: kin/home.jpg
    kind: phone
    alt: Kin's home screen on iPhone, a soft blue character with small book, map and weather icons drifting above it, and a field to write or talk to Kin.
    spec: Portrait iPhone screenshot
  - file: kin/conversation.mp4
    kind: phone
    alt: Screen recording of a voice conversation with Kin on iPhone.
    caption: A voice conversation, recorded on the phone.
    spec: Portrait iPhone screen recording, 20–40 s, with sound off
  - file: kin/morning.mp4
    kind: phone
    alt: Kin's morning check-in ringing on the lock screen and opening a voice call.
    caption: The morning ring.
    spec: Portrait iPhone screen recording, 8–15 s
  - file: kin/commitments.mp4
    kind: phone
    alt: Kin turning a spoken promise into a reminder and calendar event.
    caption: A promise becomes a reminder.
    spec: Portrait iPhone screen recording, 8–15 s
---

- **My own tool loop.** I didn't use an SDK agent. The phone streams OpenAI-style completions, assembles tool-call fragments as they arrive, runs the tools natively and loops up to four rounds, with tools switched off on the last round so it always answers. Each call and result is kept for a "steps" view.
- **Tools that touch the phone.** Remember and forget, commit and update a commitment, add and complete reminders, add calendar events, set and remove alarms, and web search. Calendar and reminders go through EventKit; the morning ring is an AlarmKit alarm.
- **Several backends, one protocol.** A direct path to models through OpenRouter with a picker, a self-hosted agent over server-sent events with its own server-side tools, and a demo backend. Switching is one tap.
- **Speech stays on the phone.** Listening uses Apple's on-device transcriber with a bundled voice-activity model to find the end of a turn. Speaking uses an on-device voice; for Turkish I ported a 1,900-line phonemizer to Swift.
- **The app keeps score, not the model.** The model creates commitments; the app tracks what got done or put off and backs off after two put-offs. Check-ins are local notifications that open voice mode with Kin speaking first.
