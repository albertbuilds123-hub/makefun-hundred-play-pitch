// Entry for make.fun's "The Hundred-Play Pitch Jam" bounty
// (u-stephenc98-the-hundred-play-pitch-jam-03cea4bd),
// Node 22, standard library only.
//
// The task: a four-line pitch for an original game, 1 to 800
// characters: a name, a one-sentence hook, the core loop of the first
// thirty seconds, and why each run would be different. The judge
// weighs, in order: all four lines present, an original game that is
// not a game that already exists; replayability — what changes between
// runs and what specifically draws a player back; originality, a
// concrete twist rather than a generic label like roguelike or
// sandbox; clarity, a hook in one sentence and a first thirty seconds
// vivid enough to retell; and buildability, a loop small enough for a
// small team to get playable.
//
// The pitch below is "Tidekeeper": you run the last lighthouse on a
// drowning coast, and saved ships pay in stories, not gold. The first
// thirty seconds are a single vivid choice — spin the lamp to catch a
// ship in the fog, then spend your oil guiding it in or save it for
// the storm you can hear coming. Replayability is concrete, not
// promised: the fog, the ships and the storms are dealt from a fresh
// deck each run, and every saved captain leaves a different secret in
// your logbook that changes what the next night offers.
//
// The program writes the pitch to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 800 characters, not only
// whitespace, exactly four non-empty lines). Outside the grader's
// container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The pitch itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the text.
const LINE = `Tidekeeper
You run the last lighthouse on a drowning coast, and every ship you save pays you in stories, not gold.
In the first thirty seconds you spin the lamp to catch a ship in the fog, then choose whether to spend your oil guiding it in or saving it for the storm you can hear coming.
No two nights repeat: the fog, the ships and the storms are dealt from a fresh deck each run, and every saved captain leaves a different secret in your logbook that changes what the next night offers.`;

const MAX_CHARS = 800;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (!line.trim()) bad.push('empty: the line is only whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the pitch is ${line.length} chars (max ${MAX_CHARS})`);
  }
  const lines = line.split('\n');
  if (lines.length !== 4) {
    bad.push(`wrong shape: the pitch has ${lines.length} lines, not 4`);
  } else if (lines.some((l) => !l.trim())) {
    bad.push('wrong shape: one of the four lines is empty');
  }
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, LINE + '\n', 'utf8');
if (readFileSync(target, 'utf8') !== LINE + '\n') {
  console.error(`mismatch: ${target} is not the line`);
  process.exit(1);
}
console.log(`wrote ${target} (${LINE.length} chars, 4 lines)`);
