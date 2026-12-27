---
title: Portfolio
status: shipped
created: 2026-12-12
touched: 2026-12-27
next: Add public/cv.pdf (no phone number in it) and push, so the CV link shows
---

# Portfolio

A one-page engineering portfolio built with Astro. It features Kin, a self-serve data assistant and Popout, then experiments and work at Insider.

## Log

- 2026-12-12 Researched the CVs and repos and wrote the proposal (docs/proposal.md). Built the site with Astro 7: content collections, media that shows only once its file exists, the data diagram, experiment figures and the OG image. Checked it at 1280 and 375 widths in dev and production.
- 2026-12-12 Made four design directions (docs/directions); picked A, refined. Rebuilt the page with an index rail, display-size project titles, a figure for every project (Kin loop, Popout moment picker) with phone versions, and a facts grid.
- 2026-12-12 Published at https://guventmz.github.io (Pages from GitHub Actions on main; the old 2023 page stays on the master branch).
- 2026-12-12 Design critique (23/32); fixed the top five: headline no longer overclaims, Kin result is an outcome, figure in the first screen, figures drawn 1:1 with 13px labels, everything on one left edge.
- 2026-12-13 Added the Kin and Popout recordings (muted, opt-in sound), contact icons, and cut visible copy from ~1,000 to ~480 words with details behind taps.
- 2026-12-13 Insider section rebuilt around internal AI tools (MCPs, skills) with tool logos; page reordered to lead with the data assistant and Insider tools after an Astra review; titles and spacing tightened.
- 2026-12-13 Calmer first screen: headline is the only big size, smaller project titles and icons, no project numbers, filled mail glyph, brighter intro (design-base review); pushed
- 2026-12-13 Design-base pass on the rest of the page: Insider and Experiments get real headings, brighter diagram labels, tech lists inside How it works, stacked tool logos, review mark; pushed
- 2026-12-24 Rebuilt the page as questions and answers on the `ask` branch (picked from docs/directions-2026-12-24): one coloured panel per answer, details behind a tap, plain page on phones
- 2026-12-24 Polish on `ask`: one swipe moves one question, a new question for the internal AI tools, F1 before and after instead of file sizes (the 97.4% is the big model, so no size next to it), the Popout film plays, email at the end on phones. Not pushed
- 2026-12-24 Merged `ask` into `main` and published it to guventmz.github.io
- 2026-12-27 Fixed the old answer's text showing through the new panel when scrolling backwards (each panel now stacks on its own). Published to guventmz.github.io
- 2026-12-27 Redrew the Popout film sharp: cut again from the original phone recording at 1440×2288. Published to guventmz.github.io
- 2026-12-27 Added an Opportunity Radar panel ("Who checks the model's work?") with the judged/checked/kept numbers from its database, plus details behind a tap. Radar was in the content files but shown nowhere. Published to guventmz.github.io
- 2026-12-27 Six sharper questions: what shipped, what broke, how I test, built from scratch, what the team relies on, how it looks. The pipeline numbers and SMS scores moved behind a tap. Published to guventmz.github.io
- 2026-12-27 Radar no longer says retired; Güven plans to bring it back. Published to guventmz.github.io
