import { mkdirSync, renameSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY_LINE =
  'LGTM on a diff where the null check guards the wrong variable: forty files skimmed in ninety seconds, and the race condition got the same enthusiastic sign-off as the lunch order.\n';

/** Writes the single-line entry atomically into the target output directory. */
function writeEntry(outputDir: string): void {
  mkdirSync(outputDir, { recursive: true });
  const targetPath = join(outputDir, 'entry.txt');
  const tempPath = join(outputDir, `.entry.${process.pid}.tmp`);
  writeFileSync(tempPath, ENTRY_LINE, 'utf8');
  renameSync(tempPath, targetPath);
}

writeEntry(process.env.MAKEFUN_OUTPUT_DIR || '/output');
