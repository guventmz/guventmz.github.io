# Media to record

Recordings go in the big stage right under each project's title, where the figure sits today; the figure then moves below the project's facts.

Put each file at the path shown. It appears on the site with no code change. Until it exists, `npm run dev` shows a labelled placeholder at that path and the public build leaves it out.

**Poster frames.** For any video, add a poster frame with the same name: `conversation.mp4` gets `conversation.jpg`. The build turns it into WebP. Without one, the browser shows the video's first frame.

**Video format.** H.264 MP4 with no audio track. The site plays videos muted, so strip sound to save size:

```bash
ffmpeg -i in.mov -an -c:v libx264 -crf 24 -preset slow -pix_fmt yuv420p -movflags +faststart -vf "scale='min(1080,iw)':-2" out.mp4
```

Aim for under 6 MB per clip.

## Kin (the most prominent)

| File | What to show | Size | Length |
|---|---|---|---|
| `src/media/kin/conversation.mp4` | A real voice conversation in which Kin calls a tool on screen, for example "remind me to call the bank at 4", and the reminder appears. Show the live transcript and the reply streaming in. | iPhone screen recording, portrait (1179×2556 on a 6.1" Pro is fine) | 20–40 s |
| `src/media/kin/morning.mp4` | The morning ring on the Lock Screen, answering it, and Kin speaking first. | Same | 8–15 s |
| `src/media/kin/commitments.mp4` | A promise in conversation turning into a commitment, then the evening review or the commitment list. | Same | 8–15 s |

Turn on Do Not Disturb and hide personal notifications before recording. Use made-up names and tasks.

## Popout

| File | What to show | Size | Length |
|---|---|---|---|
| `src/media/popout/before.mp4` | One day's raw clips played back to back, uncut and ungraded. | Landscape 16:9, 1920×1080 | 10–20 s |
| `src/media/popout/after.mp4` | The film Popout exported from those same clips. | Portrait 9:16, 1080×1920 (the export itself, not a screen recording) | 15–30 s |

Record on a real phone. The Simulator doesn't run the Vision analysis and records no sound. Use clips you own; the CC surf clips in `Demo/footage` are fine if you credit them.

## Self-serve data assistant

None needed. The diagram is the picture, and internal screens stay private.

## Optional

- `public/cv.pdf`: adds a "CV" link at the top. Remove your phone number from the public copy.
- A LinkedIn URL in `src/data/site.ts` adds a "LinkedIn" link.
