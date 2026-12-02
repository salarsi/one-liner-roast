// The entry: one line roasting a tech startup pitch, written to the output directory
// the grader hands the program (MAKEFUN_OUTPUT_DIR, /output by default).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  '"Pre-revenue" is the sound a startup makes when it runs out of ideas ' +
  'before it runs out of runway.';

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'entry.txt'), LINE);
