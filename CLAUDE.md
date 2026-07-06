# GRINDWAVE Jukebox — context pointer

This repo is the **public GitHub Pages jukebox** (a single-file generative pixel radio
PWA). Live site: https://salinator513.github.io/grindwave-jukebox/

## Where the project context lives (read this first)

The authoritative planning + conversation history is **NOT in this repo**. It lives in the
separate **`Salinator513/grindquest`** repo, which is the shared hub for the whole
GRINDWAVE / GRINDQUEST effort. If a session is told to "use chatlog.md to catch up" and
can't find it here, that's why — it's in `grindquest`. Since 2026-07-06 the log is split
by project: `CHATLOG-GRINDWAVE.md` (this jukebox) and `CHATLOG-GRINDQUEST.md` (the game);
`CHATLOG.md` there is now just a stub pointing at both.

Add the repo to the session before reading it (this repo alone is not enough scope):

- `CHATLOG-GRINDWAVE.md` — verbatim transcript of every GRINDWAVE prompt + response
  (typos and all); newest entries at the bottom. `CHATLOG-GRINDQUEST.md` — same, for the
  game track. `CHATLOG.md` — stub only (full pre-split file lives in its git history).
- `GRINDWAVE_GOALS.md` — master backlog (music, visuals, mobile, animation, sound).
- `GRINDWAVE_REWORK_PLAN.md` — the current rework plan built from Sasha's verbatim words.
- `GRINDWAVE_MOOD_GOALS.md` — the Mood / Motivation / Modes system spec.
- `GRINDWAVE_IMAGE_SCREEN_GOALS.md` — the image-first full-screen rendering goal.
- `MUSIC_STYLE_BIBLE.md`, `MUSIC_TECH_SPEC.md` — creative + technical music specs.
- `PROGRESS.md` — asked-vs-implemented tracker.

A copy of the music audit also lives in this repo at `docs/MUSIC_REPETITIVENESS_AUDIT.md`.

## Standing rules from the log

- **Log verbatim.** Every user message and every assistant response is appended, word for
  word (typos included), to `grindquest/CHATLOG-GRINDWAVE.md` for GRINDWAVE work
  (GRINDQUEST work goes to `CHATLOG-GRINDQUEST.md`).
- **Preserve offline behavior.** Any change to `index.html` must keep the site offline-safe:
  the service worker (`sw.js`), `manifest.webmanifest`, and the vendored fonts in `fonts/`
  (bump the SW cache version when assets change).
- **Art anchor is locked: style #2 — 16-bit SNES pixel art** — for all generated visuals.
- **Music identity:** keep a slight shared pixel trace, but let each station's own genre
  dominate; playback is continuous (no hard outro) and the Reshuffle button stays.
- Sasha is the final listening/visual gate; the assistants cannot approve music by ear.

## Current focus (as of the 2026-07-06 bed rework)

**SONG 001 "Late Study"** — Lo-fi Café, track 1: an authored ~30-minute song (not the old
generative engine). Sasha rejected the 909c9cb bed ("whining tone that sounds like an
annoying overworked computer fan… I don't like the bed's sound whatsoever"), so the bed was
fully reworked per `docs/SONG001_BED_AUDIT.md`: the old sustained high sine ring + midrange
drones are gone; the new bed is a dark breathing noise "air", a low D hearth drone, and
occasional soft blooms on tones of the chord actually playing — nothing sustained above
~300 Hz. The 30-minute arc and the 4:29 vinyl-crackle entrance are unchanged. Other
tracks/stations still use the generative engine for A/B comparison. Awaiting Sasha's
listening verdict on the new bed.
