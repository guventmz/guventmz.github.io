# Portfolio: proposal (phase 2)

## What the research found

Facts are from the repos, read-only. Corrections against older documents are marked.

**Kin** (apps/kin-swiftui): 407 commits in 10 days (Dec 3 to 12), ~27k lines of Swift, 55 unit tests.
- Hand-written tool loop over streamed chat completions. It assembles tool-call fragments as they stream, runs up to 4 rounds and leaves tools off on the last round. There are 11 tools: memory, commitments, EventKit reminders and events, AlarmKit alarms and web search.
- Backends sit behind one protocol: a self-hosted agent over SSE, a direct OpenRouter path with a model picker, and a demo backend.
- Voice: on-device listening (SpeechAnalyzer plus a Silero VAD), on-device speaking (Supertonic, and a Turkish voice with a 1,900-line phonemizer ported to Swift), sentence streaming, barge-in and per-stage turn timing.
- Proactive: an AlarmKit morning ring, then local notifications that open voice mode with Kin speaking first. The app, not the model, tracks commitment follow-through.
- Native: Siri and lock-screen intents, Control Center and Action button, widgets and two Live Activities.
- Honest limits: memory is a list of facts the model writes, sent with each prompt. There is no retrieval yet, no push and no TestFlight build yet.

**Popout** (lab/surf-trip-clips-into-one-film): ~9k lines of Swift, 24 commits, ready to archive but not yet submitted.
- Captures from the Lock Screen, Control Center and the Action button with a capture extension, with front and back cameras recording at once.
- Picks moments using five Vision signals: aesthetics, people, body-pose motion, saliency and frame difference. Shake is punished, and the 9:16 crop follows the subject.
- Cuts snap to the beat. The track starts at an offset so its drop lands on the best shot.
- Sound: speech ducks the music, and wind ruins a clip (SoundAnalysis).
- Writes a caption with Foundation Models.
- One custom Core Image compositor drives every look.
- **Correction:** the music is not generated on the device. It is one track composed in code at build time and bundled with the app, so the app owns it. Nothing generates pixels: it selects, crops, retimes and grades real footage.
- Good story: iOS kept killing the capture extension after about 10 seconds. The cause was the extension not handling hardware buttons, not unfinished files.

**Experiments**
- **Turkish SMS filter:** BERTurk fine-tuned on hand-labelled messages, checked with five-fold cross-validation grouped by sender, then distilled from 737 MB to a 3 MB n-gram model. A check makes sure Swift and Python agree on every message. It runs in an iOS Message Filter on the phone every day. The strongest of the three.
- **Opportunity Radar:** a cheap model scores 19 dimensions, code decides, an LLM looks only at doubtful posts, and it runs as 5 launchd services. Strong evidence of AI-tools thinking.
- **Kompass:** hybrid retrieval over 1,640 decisions with an eval harness (MRR, nDCG). Never deployed and far from games. One line at most.

## Information architecture

One page, no navigation menu. Deep-linkable anchors. Details sit behind `<details>`.

1. **Top line:** name · Istanbul · email, GitHub, LinkedIn, CV.
2. **Intro**, two lines, so the first project starts above the fold on a laptop:
   > I build AI tools people use every day, and the data systems underneath them.
   > Software and data engineer in Istanbul, five years in production.
3. **01 Kin.** The largest stage, with a portrait phone recording.
4. **02 Self-serve data assistant.** Its architecture diagram is the picture.
5. **03 Popout.** Raw clips on one side, the finished film on the other.
6. **Experiments:** 2 or 3 rows. Each opens with a small figure drawn from real numbers (737 MB → 3 MB as two bars, for example).
7. **Work:** a short list of production work: migrations, AI tooling for the data team, and the cost cut.
8. **Footer:** contact again, plus "built with Astro, no tracking".

Each featured project has the same shape:
- media first
- a one-line "what it is"
- four short lines: problem · what I built · the hard part · result
- a quiet stack line
- "How it works" (expandable): 3 to 5 engineering decisions, with the diagram where one helps

## Visual direction

- **Mood:** quiet, exact, warm.
- **Ground and ink:** a warm near-black ground (#0F0E0C) with warm off-white ink (#ECE7DF). Hierarchy comes from ink opacity (100 / 65 / 50), not extra greys.
- **Accent:** one, a darkroom-safelight orange (#F2643A). It is used only for live status ("in production"), link underlines on hover, the active path in the data assistant diagram and the Popout before/after divider.
- **Type:** the platform font (SF Pro on Apple devices) with tight tracking on display text and tabular figures for numbers.
  - Four sizes: display 40 to 56, 19, 16 and 13.
  - Two weights. No uppercase labels.
- **Layout:** editorial asymmetry, with media on a wide column and text on a narrow one. Content sits straight on the ground: no cards, borders, shadows or glass. Section numbers (01, 02, 03) are the only ornament.
- **Craft goes in two places:**
  1. The media stage. CSS-drawn phone frames at true proportions. Videos play muted only while on screen and pause off screen, with a poster frame first and nothing playing under reduced motion. Popout gets a drag-to-compare divider.
  2. The data assistant diagram. A hand-built SVG of the two paths, the vetted template (exact, no LLM) and the agent (text to SQL), merging at a permission check. On scroll, the request travels one path in the accent colour.
- **Motion:** short fade and lift on enter (200 ms, ease-out). Nothing else moves.

## Media rule

- Each media item in the content files has `ready: true|false`.
- In `npm run dev`, items that are not ready show a labelled placeholder at the right aspect ratio, with the filename to supply.
- In the production build they are left out, and the text column widens to fill the space.

## Tech

- Astro 5, TypeScript, plain CSS with custom properties, no UI framework.
- About 1 kB of client JavaScript, for the in-view video playback and the compare slider.
- Project content is in `src/content/projects/*.md` (frontmatter plus body), loaded with a content collection.
- `astro:assets` handles images. Videos are H.264 MP4 with a poster.
- Open Graph image made at build time from a static SVG.
- Deploys as a static `dist/` to Cloudflare Pages or GitHub Pages.
