/**
 * Write the Content-Security-Policy tag into every published page.
 *
 * GitHub Pages, which serves passport.vin, sends no security headers and lets
 * nobody set them, so each page carries the app server's page policy
 * (scripts/lib/app-http.mjs, pageCsp) as a <meta http-equiv> tag. The policy
 * lists a hash of each inline script, so a page whose inline script changes
 * needs its tag written again; test/app/app-http.test.mjs fails until it is.
 *
 *   node scripts/csp-meta.mjs           write the tag into every page
 *   node scripts/csp-meta.mjs --check   list the pages whose tag is missing or stale
 *
 * SPDX-License-Identifier: Apache-2.0
 */
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { withCspMeta } from './lib/app-http.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CHECK = process.argv.includes('--check');

/** Every page the Pages job publishes (site/ as the root), plus the deck in deck/, which is off
 *  the website since 20 Dec 2026 but keeps the same policy for whoever serves it from a clone. */
export function publishedPages(root = ROOT) {
    const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
    return [...walk(join(root, 'site')), ...walk(join(root, 'deck'))].filter((f) => f.endsWith('.html')).sort();
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
    const stale = [];
    for (const file of publishedPages()) {
        const html = readFileSync(file, 'utf8');
        const want = withCspMeta(html);
        if (want === html) continue;
        stale.push(relative(ROOT, file).split('\\').join('/'));
        if (!CHECK) writeFileSync(file, want);
    }
    if (CHECK && stale.length) {
        console.error(`csp-meta: ${stale.length} page(s) carry no policy tag or a stale one:\n  ${stale.join('\n  ')}\nRun: node scripts/csp-meta.mjs`);
        process.exit(1);
    }
    console.log(CHECK ? 'csp-meta: every page carries its current policy tag' : `csp-meta: ${stale.length} page(s) written`);
}
