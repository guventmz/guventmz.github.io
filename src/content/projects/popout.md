---
order: 3
title: Popout
summary: Film moments from the Lock Screen. Each evening the phone cuts the day into a short vertical film, on device.
status: Ready for release
year: "2026"
figure: popout
layout: pair
story:
  problem: I came back from trips with dozens of clips and never edited any of them.
  built: An iOS camera you open from the Lock Screen, Control Center or the Action button, recording front and back cameras at once. An editor then picks the best seconds of each clip and cuts them to music.
  hard: Choosing well without asking anyone. Frames are scored with five Vision signals; a little movement earns points, camera shake loses many, and the 9:16 crop follows the subject.
  result: Release-ready, with store listing and privacy work done. Nothing leaves the phone, and no data is collected.
stack: [Swift, AVFoundation, Vision, Core Image, SoundAnalysis, Foundation Models]
media:
  - file: popout/before.mp4
    kind: video
    alt: The raw clips from one day, played one after another.
    caption: "Before, the day’s raw clips."
    spec: Landscape 16:9, 1920×1080, 10–20 s, raw clips back to back
  - file: popout/after.mp4
    kind: portrait
    alt: The film Popout cut from the same clips.
    caption: "After, the film Popout made."
    spec: Portrait 9:16, 1080×1920, the exported film, 15–30 s
---

- **Picking moments.** Up to 120 frames per clip are scored for aesthetics, people, body-pose movement and frame difference, with saliency as a fallback when Vision misses a small subject in a wide shot. Every window is tried, and the weakest moments go first when the film runs long.
- **Cutting to the beat.** Cuts snap to whole beats, cut length follows how lively the shot is, and the track starts at an offset so its drop lands on the best moment. The music is one track I composed in code, so the app owns it.
- **Listening too.** SoundAnalysis checks each clip: voices duck the music, and wind noise gets a clip dropped.
- **Captions on device.** Apple's Foundation Models write a short caption from the weekday and what Vision saw, with retries and a plain fallback.
- **The bug worth telling.** iOS killed the Lock Screen capture extension after about ten seconds. The cause was not unfinished files: an extension that doesn't handle the hardware buttons gets killed. Handling them fixed it.

This is editing, not generation: every frame in the film is real footage, selected, cropped, retimed and graded.
