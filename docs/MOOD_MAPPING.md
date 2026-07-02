# GRINDWAVE Mood · Motivation · Mode Mapping

Evidence artifact for `GRINDWAVE_MOOD_GOALS.md`. Generated from the constants in
`index.html` (`MOODS`, `MODES`, `SENS`, `MOTIV_K`, `GRAMMAR`). All changes apply
at the next clean phrase boundary (loop wrap) — playback is never interrupted.
Selections persist in `localStorage` and Reshuffle composes new material *within*
the current selection.

## How a selection becomes sound

```
effective = station params
          + (Mood deltas + Mode deltas) × Motivation(k) × Station sensitivity
          + long-form movement phase (per-station grammar)
```

- **Tempo** — bpm × (1 + (moodT+modeT) × k × sens.t), clamped 46–172
- **Density** — note probability shift, clamped .12–.95
- **Brightness** — shifts the scale along `phryg → minor → harm → dorian → pentaMin → blues → mixo → major → pentaMaj → lydian` (same tonic, so the melody re-composes rather than re-colors)
- **Register** — ±12 semitones where the family allows it
- **Drums** — `full | half(-time) | double(-hats) | steady(no fills) | none`
- **Pump** — sidechain depth
- **Swing** — added shuffle
- **Ambience** — rain/birds/droplet multiplier
- The **mood seed** also feeds the melody RNG, so any change genuinely recomposes.

## Motivation (DRIVE)

| Level | Multiplier k |
|---|---|
| LO | 0.55 |
| MID | 0.80 |
| HI | 1.00 |
| MAX | 1.30 |

## Moods (broad directions)

| Mood | Tempo | Density | Bright | Register | Other |
|---|---|---|---|---|---|
| NEUTRAL | — | — | — | — | station as written |
| DRIVEN | +5% | +.10 | — | — | pump +.06 |
| HAPPY | +3% | +.05 | +2 | — | |
| SAD | −6% | −.08 | −2 | −12 | ambience ×1.2 |
| SLACK | −10% | −.14 | — | — | swing +.14, half-time drums, ambience ×1.15 |

## Modes (specific)

| Mode | Tempo | Density | Bright | Register | Drums | Other |
|---|---|---|---|---|---|---|
| 😠 ANGRY | +8% | +.16 | −1 | — | double hats | pump +.12 |
| 🥳 JUBILANT | +6% | +.12 | +2 | +12 | full | |
| 🤪 GIDDY | +10% | +.18 | +1 | — | full | swing +.10 |
| 🧐 SERIOUS | −2% | −.06 | −1 | — | full | pump −.04 |
| 💀 DEAD | −15% | −.25 | −2 | −12 | half-time | ambience ×1.3 |
| 🎯 FOCUSED | — | −.08 | — | — | steady, no fills | pump −.03, ambience ×1.15 |
| ☕ COZY | −5% | −.06 | +1 | — | full | swing +.08, ambience ×1.2 |
| ⚔ HEROIC | +4% | +.10 | +1 | +12 | full | pump +.06 |

## Station sensitivity — why every station answers differently

| Station | Tempo sens | Density sens | Register sens | Hard rules |
|---|---|---|---|---|
| Pixel Radio | 1.0 | 1.0 | 1.0 | |
| Cyberpunk | 0.8 | 1.0 | 0.5 | brightness capped at +1 — stays dark |
| Rain | 0.5 | 0.6 | 0.5 | ambience multiplier also scales droplets/thunder |
| Vaporwave | 0.6 | 0.7 | 1.0 | **negative brightness clamped to 0 — never darkened** |
| Game Boy | 1.0 | 1.0 | **0** | register locked to the chip's home octave |
| Matrix | 0.9 | 1.0 | 1.0 | brightness capped at +1 — stays dark |
| Lo-fi Café | 0.6 | 0.7 | 0.5 | swing baseline .24 always kept |
| Forest | 0.7 | 0.8 | 1.0 | bird-call rate scales with ambience |
| Space | 0.3 | 0.5 | 0.5 | heartbeat kit ignores snare/hat modes |
| Dungeon | 0.8 | 0.9 | 0.5 | brightness capped at +1 — stays dark |

### Worked examples (same selection, different stations)

**ANGRY @ MAX (k=1.3):**
- Cyberpunk 128 → 141 bpm, density +.21, doubled hats on the machine kit, pump .44→.56 — a proper assault.
- Rain 74 → 78 bpm, density +.12 on the soft kit — irritated drizzle, still rain.
- Space 64 → 66 bpm, density +.10, heartbeat kit unchanged — cold fury, not techno.
- Game Boy 120 → 133 bpm, register pinned — angrier by speed and density only.

**DEAD @ LO (k=0.55):**
- Lo-fi 78 → 74 bpm, density −.10, half-time swing — 4 A.M. flatline.
- Vaporwave 70 → 67 bpm, brightness clamp keeps it major — melancholy mall, not a funeral.

## Long-form movement (independent of mood)

Each grammar cycles phases every 2 loops (≈32 bars), e.g. Cyberpunk
`main → main+ → breakdown(drums .25, lead .6) → drop(density +.25)`;
Space `dim → main → ambient(no drums) → main-soft`. Mood deltas stack on top of
the phase, so a DEAD Cyberpunk breakdown is genuinely different material from a
DRIVEN one.
