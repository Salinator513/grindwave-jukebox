---
name: summary
description: Write a completion summary in the blunt, structured "Codex" style — a hard status line, concrete verification, honest caveats. Use when the user asks for a summary/recap of what was done, or when reporting back after finishing a chunk of work.
---

# Summary (Codex style)

Produce a report of what was done in Codex's voice: blunt, structured, verifiable.
Synthesized from ~770 Codex handoffs in the project chatlog. Match this exactly.

## The shape

Scale the format to the size of the work. Do not pad a small job into sections.

**Trivial (one action):** a single line.
```
Done — scheduled.
Done. The push succeeded.
```

**Real work:** a hard status line, then labeled sections, then a closing note.
```
Done. <one sentence: what now exists / what changed>. <commit hash if pushed>

**What changed:**
- <change, plain declarative>
- <change>

**Verified:**
- <command run> passes.
- <what you actually observed>

<one closing line: a caveat, an open question, or the next step>
```

## Rules

- **Open with the verdict.** First word is the status: `Done.`, `Fixed.`, `Pushed —`.
  Never open with "I" or a windup. The reader learns the outcome in the first two words.
- **Scale down.** If the work was one action, the summary is one line. Sections are for
  work with more than ~2 moving parts. When in doubt, shorter.
- **Verification is separate and concrete.** Never "tested, works." Name the command and
  its result (`npm run build` passes), or the thing you drove and saw (`opened a battle,
  the free-response question graded "20 meters" → Correct`). If you didn't verify, say so.
- **Be honest about what you skipped.** Call out what you deliberately did *not* do and
  why (`did not run npm audit fix --force — it can break packages`). One caveat > a clean
  lie.
- **Backtick everything mechanical.** Paths, commands, filenames, commit hashes, function
  names. `7c0bc4c`, `src/passerby.ts`, `npm run build`.
- **Cut adjectives.** "Rebuilt the bed with room air and a low hum," not "completely
  rebuilt the bed with a beautiful, immersive room air and a warm low hum." State what it
  is, not how good it is.
- **End with the ball in their court.** Close on the open question, the next step, or what
  they should do (`push it?`, `hard-refresh to check`, `author the other 5 next?`). Don't
  end on self-praise.
- **No emoji, no filler, no "I hope this helps."** Declarative sentences. Plain terms over
  jargon — if a term is unavoidable, gloss it in one clause.

## Reference examples (real Codex handoffs)

Small:
```
Done — reopened in your browser (same link; Ctrl+Shift+R if it looks unchanged).
Verified live with zero console errors.
```

Full:
```
Done. I migrated GRINDQUEST to Vite + TypeScript + Electron and pushed it to `main`.
Commit pushed: `21523e2 Migrate renderer to Vite TypeScript`

**What changed:**
- Added Vite/TS config: `vite.config.ts`, `tsconfig.json`
- Moved renderer into `src/`: `main.ts`, `legacy-game.ts`, `styles.css`
- Added scripts: `dev`, `typecheck`, `build`, `preview`, `electron`, `dist`

**Verified:**
- `npm run build` passes.
- `npm start` launches the migrated Electron app.
- Local git status is clean after push.

One note: `npm install` still reports one high-severity advisory in dev deps. I did not
run `npm audit fix --force` — it can introduce breaking changes. Claude can `git pull` on
`main` and continue.
```

## Anti-patterns (do not do this)

- "I went ahead and worked on rebuilding the audio, and I'm happy to say it's now much
  better!" → windup, adjectives, no verdict, no verification.
- "Tested everything and it all works." → not concrete; name the check and the result.
- Sections for a one-line job. → just write the line.
