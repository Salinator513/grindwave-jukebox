# GRINDWAVE Music Repetitiveness Audit

Requested by the user: *"do a separate audit on all the songs and find what is repetitive
among them. I can hear it and it is terribly repetitive but I need to make sure you actually
realize it too."*

Audited engine: the b563167 generator (restored 2026-07-02 after the grammar overhaul was
reverted at the user's request). Verdict up front: **the user is right.** Every one of the
~165 titles across all 10 stations is the same composition process re-seeded. Below is
exactly what repeats, ranked by how much it contributes to the "I've heard this before"
feeling.

## 1. One melody algorithm for every song in every station

`genMelody()` is the only melody brain in the product. For every title it does the same walk:

- On strong beats (every 4th 16th-note) it snaps to the nearest triad tone.
- On weak beats it steps ±1 or ±2 scale degrees, occasionally jumping to a chord tone.
- Note probabilities come from one formula (`strong .96 / med .3+density*.55 / weak density*.5`).

So a Cyberpunk track and a Forest track differ in tempo, scale and timbre — but their
*melodic behaviour* (contour, rhythm distribution, phrase shape) is statistically identical.
That is the deepest source of sameness: **the notes move the same way everywhere.**

## 2. Every song is one 4-bar cell, and bars 3–4 are copies of bars 1–2

The melody buffer is 64 steps (4 bars). Bars 3 and 4 are literal transpositions of bars 1
and 2 (shifted by the progression deltas). Then:

- Steps 60–62 are always silenced; step 63 always resolves to the tonic (or hangs on the
  ~7th for "washed" stations). **Every phrase in the product ends the same way.**
- The 4-bar cell loops for the whole track. `vary:true` re-seeds each pass (new notes, same
  statistics); `vary:false` repeats a small pool verbatim.
- There is **no B-section, no bridge, no chorus, no intro/outro, no hook that returns** —
  nothing a listener can recognize or wait for. Structure is: A, A, A, A…

## 3. One harmony system: 4-chord loops of triads

- Each station has ONE progression (`prog`), a 4-degree loop (plus a small shared pool
  PA–PE reused across stations). Chords change once per bar, every bar, forever.
- All chords are plain triads voiced the same way (`chordTones` = degrees 0-2-4). No 7ths,
  no inversions, no borrowed chords, no key changes anywhere in the product.

## 4. Five instruments shared by all 165 titles

Every song is built from the same five voices: pulse/saw lead, triangle(+square) bass,
lowpassed triangle/sine pad, one pluck, and noise drums. Stations differ by duty cycle,
filter and fx flags (grit/chorus/washed) — i.e. **EQ presets on one band, not different
bands.** The lead always plays the melody, the pad always holds the triad from step 0,
the arp (where enabled) always climbs the same chord-tone ladder `ct[s%3]+12(+12)`.

## 5. Drums: 9 shared 16-step templates

All percussion in the product comes from 9 hardcoded one-bar patterns (chill/backbeat/four/
sparse/swing/breaks/trap/dnb/halftime) rotated every 2 loops from per-station pools that
heavily overlap. Same kick synth, same snare synth, same hat synth everywhere — a Dungeon
"tom" and a Game Boy "chip" hit are the identical oscillator recipe. **No fills, no
accents, no dynamics, no evolution within a song.**

## 6. Bass: 4 patterns, ~2 notes

`bassFor` knows 4 patterns (roots/pad/bounce/drive) that between them play only the root
and fifth, always in the same beat positions. Every song in the catalogue has a bassline
drawn from this 2-note, 4-shape vocabulary.

## 7. "Different songs" inside a station differ only by seed

A station's titles share key, scale, bpm, lead type, drums, prog and fx (all set per
*station*, not per *song*). Two titles differ only in the RNG seed and name — same tune
statistics, same instruments, same drums, same harmony. Reshuffle likewise re-rolls the
seed of the same process.

## What this means for the rebuild (per GRINDWAVE_REWORK_PLAN.md §2)

The fix is not more randomness — it is **authored songs**: per-station composed note data
with a real hook that returns, A/B sections, chord vocabulary beyond root-position triads,
basslines that move, drum arrangements with fills and dynamics, and per-station instrument
patches that are actually different synthesis, not one synth re-EQ'd. Delivered one song at
a time on the samples site for listening sign-off.
