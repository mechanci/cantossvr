// Builds dist/ for Cloudflare Pages. The game lives under /cantossvr/, so only index.html is copied there.
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = `${root}dist`;

rmSync(dist, { recursive: true, force: true });
mkdirSync(`${dist}/cantossvr`, { recursive: true });
cpSync(`${root}index.html`, `${dist}/cantossvr/index.html`);
writeFileSync(`${dist}/_redirects`, '/cantossvr /cantossvr/ 301\n');
// Without a 404.html, Pages treats the site as a single-page app and answers unknown paths with the root page.
writeFileSync(`${dist}/404.html`, '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Not found</title><p>Page not found.</p></html>\n');
console.log('Built dist/cantossvr/index.html');
