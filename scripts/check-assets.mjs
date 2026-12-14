import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const groups = JSON.parse(readFileSync(join(root, 'src/content/toolkit.json'), 'utf8'));
let failures = 0;
for (const { technologies } of groups) for (const technology of technologies) {
  const exists = path => path && existsSync(join(root, 'public', path.slice(1)));
  if (exists(technology.icon)) continue;
  if (exists(technology.fallback)) console.warn(`Brand sync pending: ${technology.name} (generic fallback available)`);
  else { console.error(`Missing asset: ${technology.name}`); failures++; }
}
if (failures) process.exitCode = 1;
else console.log('Every toolkit item has a local asset or explicit fallback.');
