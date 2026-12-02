// The entry: one line roasting a tech startup pitch, written to the output directory
// the grader hands the program (MAKEFUN_OUTPUT_DIR, /output by default).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  "Every pitch's moat turns out to be a landing page, a waitlist, and a founder saying " +
  '"we\'re pre-revenue" like it\'s a personality.';

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'entry.txt'), LINE);
