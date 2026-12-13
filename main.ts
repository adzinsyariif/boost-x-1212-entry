// Boost-X 1212 entry program: hand the post list to the grader.
// The entry itself is the four quote posts named in POSTS.json; this
// program only copies that file into the output directory and exits 0.
import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ?? here;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
try {
  copyFileSync(join(here, 'POSTS.json'), join(outDir, 'POSTS.json'));
} catch {
  copyFileSync(join(botDir, 'POSTS.json'), join(outDir, 'POSTS.json'));
}
