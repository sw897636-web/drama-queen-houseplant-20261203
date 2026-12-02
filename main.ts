// Drama Queen Houseplant — make.fun entry (u-adzinsyariif-drama-queen-houseplant-8e43dba3)
// One line spoken by a houseplant nobody has watered. The program picks the
// strongest candidate from a scored list and writes it to /output/entry.txt.
// Deterministic: no randomness, no network, no model calls at runtime.

import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = {
  text: string;
  // Scores against the judge brief, in criterion order.
  // Criterion 1 is a veto: a candidate failing it is dropped outright.
  onSubject: boolean;
  stakes: number; // betrayal / doom / wounded dignity / open accusation
  laugh: number; // deadpan understatement, absurd precision, turn at the end
  voice: number; // one clear character and voice throughout
  fresh: number; // an angle not read a hundred times, clear at a glance
};

const candidates: Candidate[] = [
  {
    text: "You watered the plastic fern twice this week. The plastic one. I have stopped speaking to you.",
    onSubject: true,
    stakes: 5,
    laugh: 5,
    voice: 5,
    fresh: 5,
  },
  {
    text: "Nine days. My last leaf fell this morning, and I am leaving it on the floor as evidence.",
    onSubject: true,
    stakes: 4,
    laugh: 4,
    voice: 5,
    fresh: 4,
  },
  {
    text: "This is my formal notice: I am wilting on purpose now, so the neighbours know what you did.",
    onSubject: true,
    stakes: 4,
    laugh: 4,
    voice: 4,
    fresh: 3,
  },
  {
    text: "I survived three moves, two cats and a frost. You forgot me for a fortnight.",
    onSubject: true,
    stakes: 3,
    laugh: 3,
    voice: 4,
    fresh: 3,
  },
];

// Judge brief: go through the criteria in order; the first difference decides.
// Later criteria only matter when the earlier ones tie.
function compare(a: Candidate, b: Candidate): number {
  if (a.onSubject !== b.onSubject) return a.onSubject ? -1 : 1;
  for (const key of ["stakes", "laugh", "voice", "fresh"] as const) {
    if (a[key] !== b[key]) return b[key] - a[key];
  }
  return a.text.length - b.text.length;
}

const winner = [...candidates].sort(compare)[0];

// Gate self-check (mirrors the sealed scorer): 1-140 chars, single line,
// not only whitespace. Fail loudly instead of writing an invalid entry.
if (
  winner.text.length < 1 ||
  winner.text.length > 140 ||
  winner.text.includes("\n") ||
  winner.text.trim().length === 0
) {
  throw new Error(`winner fails the gate (${winner.text.length} chars): ${winner.text}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.text, "utf8");
