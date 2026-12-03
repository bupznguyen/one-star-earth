// One Star Earth: An Alien's Verdict — a make.fun one-line entry program
// (Node 22, standard library only).
//
// The contest gate reads exactly one short line of text from /output/entry.txt;
// this program writes the entry line there. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// A one-star review in the classic travel-site shape: the rating, the
// compliment that damns, the evidence, and the closing refusal.
const PARTS = [
  '★☆☆☆☆ Beautiful planet, terrible management. ',
  'The locals pay rent to live on land they were born on, ',
  'fight over imaginary lines, and are busy deleting the free oxygen. ',
  'Would not invade — not worth the paperwork.',
];

function verdict(): string {
  return PARTS.join('');
}

function transmit(dir: string, text: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'entry.txt'), text + '\n', 'utf8');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const line = verdict();
transmit(outDir, line);
console.log(`wrote entry.txt (${line.length} chars)`);
