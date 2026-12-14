import { mkdir, writeFile, rename } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const directory = fileURLToPath(new URL('../public/brands/', import.meta.url));
const sources = [
  ['hermes-agent.svg', 'https://raw.githubusercontent.com/NousResearch/hermes-agent/main/assets/nous-girl-black.svg'],
  ['openclaw.svg', 'https://raw.githubusercontent.com/openclaw/openclaw/main/ui/public/favicon.svg'],
  ['java.svg', 'https://raw.githubusercontent.com/devicons/devicon/master/icons/java/java-original.svg'],
  ['aws.svg', 'https://raw.githubusercontent.com/devicons/devicon/master/icons/amazonwebservices/amazonwebservices-original.svg'],
];
await mkdir(directory, { recursive: true });
let failures = 0;
for (const [name, url] of sources) {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(15000), redirect: 'error' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = (await response.text()).replace(/<animate(?:Transform|Motion)?\b[^>]*\/>/gi, '');
    if (data.length > 750_000 || !/<svg\b/i.test(data) || /<(?:script|foreignObject|iframe|object|embed)\b|\bon[a-z]+\s*=|(?:href|src)\s*=\s*["'](?:https?:|javascript:)/i.test(data)) {
      throw new Error('Unexpected or unsafe SVG content; manual review required.');
    }
    const output = join(directory, name);
    await writeFile(`${output}.tmp`, data, 'utf8');
    await rename(`${output}.tmp`, output);
    console.log(`Imported ${name} from ${url}`);
  } catch (error) {
    failures++;
    console.error(`Could not import ${name}: ${error.message}`);
  }
}
if (failures) {
  console.error('Existing files remain available. Review failed assets manually.');
  process.exitCode = 1;
}
