# SONG 001 "Late Study" — 3am Bed Audit

Requested by the user after rejecting the 909c9cb bed: *"it placed a whining tone that
sounds like an annoying overworked computer fan, and honestly I don't like the bed's sound
whatsoever."* Method mirrors docs/MUSIC_REPETITIVENESS_AUDIT.md: inventory what is actually
sounding — which layers, what synthesis, where in the spectrum, at what level — and find
why it reads as machine-whine instead of late-night presence.

Audited build: the 909c9cb bed (`drnOn`/`drnVoice`/`drnStep` in index.html). Verdict up
front: **the user is right, and it isn't one bad parameter — the whole design is built from
the sound machines make.** The bed tries to create "presence" out of sustained, narrowband,
mid/high-register tones. Sustained narrowband mid/high tones ARE fan whine — that's the
acoustic definition of it. Below is the layer-by-layer accounting, ranked by how much each
contributes to the fan percept.

## 1. The "ring": two naked sine waves, on for 30 minutes straight

The top layer is two continuous sine oscillators with nothing else in them:

- **r1**: pure sine at 880 Hz (A5), amplitude .014, gliding among 880 / 1047 / 1175 /
  1319 Hz (A5–E6).
- **r2**: pure sine locked one octave above r1 — **1760–2637 Hz** — amplitude .006, whose
  only amplitude motion is a 20-second LFO of ±.002.

Why this is a computer fan, point by point:

- **A sustained naked sine at 0.9–2.6 kHz is the spectral signature of motor whine** (fans,
  CRTs, chargers, tinnitus): one narrowband partial, no harmonics, no noise skirt, no
  attack, no decay, no end. Nothing in a nighttime room sounds like this; small spinning
  machines do.
- **It sits in the ear's maximum-sensitivity band.** Around 1–3 kHz steady tones are heard
  loudest relative to everything else, and at *quiet* listening levels the equal-loudness
  curves tilt further in this band's favor — so the softer the mix, the more the ring
  dominates.
- **Its level was highest exactly where the mix is emptiest.** The ring bus sat at .6 under
  peak drums, .85 under soft drums, and **1.1 in the drum-less drifts** — the "alone at 3am"
  sections got the loudest whine over the least cover.
- **Its only motion is a 5-second exponential pitch glide** every 8 bars. A slow continuous
  glide on a pure tone is the gesture of a fan changing RPM (or a siren, or a hearing
  test) — it reads as machinery *speeding up*, the opposite of "time has stopped."
- **It never stops and never breathes.** 30 minutes without a single release; the ear is
  never allowed to let go of it.
- **It bypassed the sidechain pump** (routed straight to master), so it never ducked with
  the kick — a static overlay lying on top of the song rather than living inside it.

## 2. The drone voices: held midrange chords, static and harmony-blind

Under the ring, one "voice" at a time — 2–3 continuous sine/triangle oscillators —
crossfading every 8–16 bars:

- **Register 293–880 Hz (D4–A5): the midrange.** Same shelf as the keys and the melody,
  not under them. A bed that shares the melody's register isn't a floor, it's clutter —
  and held pure tones at 300–900 Hz are the *other* half of appliance hum (transformer /
  fridge whine lives right there).
- **Static inside each voice.** Constant ±4-cent detune, no vibrato, no filter motion, no
  amplitude motion; the lowpass parked at 1700–3400 Hz, wide open relative to everything
  the voices contain. The only life is the crossfade itself — one event per 19–47 seconds.
- **Harmony-blind.** The voices are pinned to D/A/E/G pitch classes while the song's
  changes walk Dm9→G13→Cma9→Am7 / Fma7→Em7→…. In the W and Y drift progressions the
  [A4+E5] voice lands on the Bb69 bars: **a minor 9th and a tritone against the chord.**
  The bed played wrong notes precisely in the exposed drift sections.
- Effective level ≈ .012 per oscillator, continuous — in energy-over-time terms comparable
  to the hats and crackle, because unlike them it never decays.

## 3. Vinyl crackle (`ambT`): fine — out of scope

Enters at bar 92 (4:29), .004–.006, quietest under peaks. Not implicated in the fan
percept (broadband, textured, high). Behavior kept exactly as-is per the user's
boundaries.

## Root cause in one sentence

Real 3am-room presence is **broadband** (air, distant rumble) and **low** (building hum you
feel more than hear), with highs appearing only as brief events — this bed built presence
out of **sustained narrowband tones in the mid/high register**, which is the register and
the behavior of machinery.

## Design consequences (these drive the rework)

1. **Nothing sustained and narrowband above ~300 Hz. Ever.** That rule alone deletes the
   fan.
2. **Presence = a dark broadband "air" layer + a low tonic drone.** Looped brown noise,
   lowpassed to ~500–900 Hz, breathing at a human rate (~14 s), is a room. A D pedal at
   73–147 Hz (D works over every chord in the song's vocabulary: root of Dm9/Dsus, 5th of
   G13, 9th of Cma9, 11th of Am7, 6th of Fma7, b7 of Em7, 3rd of Bb69) is the hum you feel.
3. **Slow swells, never glides.** Everything moves by breathing (5–15 s gain/filter
   swells) or crossfades; nothing slides in pitch.
4. **High register = events, not tones.** Occasional soft blooms (2.4 s rise, ~5 s die)
   on tones of **the chord actually playing** — the bed becomes harmony-aware — with a
   faint shimmer so they never sit still. Overlapping and frequent in the drifts (a slow
   canopy), sparse under peaks.
5. **The bed rides the sidechain pump** (drone + blooms), so the song breathes through it
   instead of it lying on top. The air stays on master — rooms don't duck.
6. **Dynamics follow the arc:** fuller and darker in the drifts, leaner/brighter/rarer
   under peaks — same "moves with the song" intent as before, now expressed in register
   and density instead of a louder whine.

Known trade-off to flag for listening: the new floor lives low (73–300 Hz), which tiny
phone speakers barely reproduce — on a phone the bed will be mostly air-noise + blooms +
crackle, on anything better the room appears. The user is the listening gate, as always.
