// NestEgg — main.ts (Node 22, standard library only).
// Hands the site in: copies app/ and screenshots/ from beside this file to
// /output (or MAKEFUN_OUTPUT_DIR outside the grader) and writes
// /output/dossier.json with the vendored make.fun library, as the starter does.
// Paths are resolved from this file's own directory, never from the cwd:
// the grader runs `node /bot/main.ts` with cwd != /bot.
// Screenshots are taken separately, before submission, with the maker's own
// Playwright script — main.ts itself never needs a browser or the network,
// because the grader runs it in a fresh container with neither.
import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Fail loudly instead of handing in a broken entry: the site and its
// screenshots must be present beside this file before anything is copied.
if (!existsSync(join(here, 'app', 'index.html'))) throw new Error('missing app/index.html beside main.ts');
const shots = existsSync(join(here, 'screenshots'))
  ? readdirSync(join(here, 'screenshots')).filter(f => statSync(join(here, 'screenshots', f)).isFile())
  : [];
if (shots.length < 3 || shots.length > 4) throw new Error(`expected 3-4 screenshots, found ${shots.length}`);

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);
