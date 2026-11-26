// Write one joke line without a trailing newline.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.OUTPUT_DIR || '/output';
mkdirSync(outputDir, { recursive: true });
const entryText = 'HR scheduled a mandatory work-life balance workshop for 9 p.m. on Sunday, '
  + 'then wrote up everyone who chose balance.';
writeFileSync(join(outputDir, 'entry.txt'), entryText, 'utf8');
