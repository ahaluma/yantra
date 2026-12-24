// Collects the files of the site in _site/ and tells the service worker which ones to keep for
// offline use. Run: node build.mjs
import { createHash } from 'node:crypto';
import { cpSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const SITE = ['index.html', 'css', 'js', 'lang', 'fonts', 'icons', 'manifest.webmanifest', 'robots.txt', 'sw.js', 'third-party-licenses.txt'];
const root = import.meta.dirname, out = join(root, '_site');

rmSync(out, { recursive: true, force: true });
for (const f of SITE) cpSync(join(root, f), join(out, f), { recursive: true });

const files = readdirSync(out, { recursive: true }).map((f) => f.replaceAll('\\', '/'))
  .filter((f) => statSync(join(out, f)).isFile() && !f.endsWith('.txt') && f !== 'sw.js').sort();
const hash = createHash('sha256');
for (const f of [...files, 'sw.js']) hash.update(f).update(readFileSync(join(out, f)));

// The page itself is kept under "./": Cloudflare redirects index.html there
const list = files.map((f) => (f === 'index.html' ? './' : f));
const sw = readFileSync(join(out, 'sw.js'), 'utf8')
  .replace("CACHE = 'yantra-dev'", `CACHE = 'yantra-${hash.digest('hex').slice(0, 12)}'`)
  .replace('FILES = []', `FILES = ${JSON.stringify(list)}`);
writeFileSync(join(out, 'sw.js'), sw);
console.log(`_site: ${list.length} files for offline use`);
