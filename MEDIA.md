# Media to record

Recordings go in the big stage right under each project's title, where the figure sits today; the figure then moves below the project's facts.

Put each file at the path shown. It appears on the site with no code change. Until it exists, `npm run dev` shows a labelled placeholder at that path and the public build leaves it out.

**Poster frames.** For any video, add a poster frame with the same name: `conversation.mp4` gets `conversation.jpg`. The build turns it into WebP. Without one, the browser shows the video's first frame.

**Video format.** H.264 MP4 at 30 fps. Videos autoplay muted; an item with `sound: true` keeps its audio track and gets a "Play with sound" button. Hide the screen-recording dot in the Dynamic Island by patching it with nearby pixels (see the git log for the ffmpeg filters used on the Kin and Popout clips).

```bash
ffmpeg -i in.mov -c:v libx264 -crf 26 -preset slow -pix_fmt yuv420p -r 30 -c:a aac -b:a 96k -movflags +faststart out.mp4
```

Aim for under 10 MB per clip.

## Kin (the most prominent)

| File | What to show | Size | Length |
|---|---|---|---|
| `src/media/kin/conversation.mp4` (done) | A real voice conversation in which Kin calls a tool on screen, for example "remind me to call the bank at 4", and the reminder appears. Show the live transcript and the reply streaming in. | iPhone screen recording, portrait (1179×2556 on a 6.1" Pro is fine) | 20–40 s |
| `src/media/kin/morning.mp4` | The morning ring on the Lock Screen, answering it, and Kin speaking first. | Same | 8–15 s |
| `src/media/kin/commitments.mp4` | A promise in conversation turning into a commitment, then the evening review or the commitment list. | Same | 8–15 s |

Turn on Do Not Disturb and hide personal notifications before recording. Use made-up names and tasks.

## Popout

| File | What to show | Size | Length |
|---|---|---|---|
| `src/media/popout/film.mp4` (done) | The silent loop on the page: three surf shots cut from the original phone recording (not the smaller `app.mp4`), with the lines redrawn from its brightness at about three times the size, 12 drawings a second like the app. `film.png` is its first frame. | 1440×2288 | 6 s |
| `src/media/popout/app.mp4` (done) | Picking a look, the film playing, trimming, rendering and landing on Today. | iPhone screen recording, portrait | about 85 s |

## Self-serve data assistant

None needed. The diagram is the picture, and internal screens stay private.

## Optional

- `public/cv.pdf`: adds a "CV" link at the top. Remove your phone number from the public copy.
- A LinkedIn URL in `src/data/site.ts` adds a "LinkedIn" link.
