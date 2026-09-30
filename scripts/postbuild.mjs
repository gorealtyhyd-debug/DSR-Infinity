// Build-time only: reshapes Next's static export into dist/{index.html, assets/, .htaccess}
import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('dist');
const NEXT = path.join(DIST, '_next');
const ASSETS = path.join(DIST, 'assets');

function merge(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name), d = path.join(dest, e.name);
    if (e.isDirectory()) merge(s, d); else fs.renameSync(s, d);
  }
}
function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    e.isDirectory() ? walk(p, out) : out.push(p);
  }
  return out;
}

if (fs.existsSync(NEXT)) { merge(NEXT, ASSETS); fs.rmSync(NEXT, { recursive: true, force: true }); }

// remove Next build cache / server leftovers that are not needed on shared hosting
for (const junk of ['cache', 'server', 'types', 'trace', 'build-manifest.json', 'package.json', 'export', 'export-marker.json', 'images-manifest.json', 'prerender-manifest.json', 'required-server-files.json', 'routes-manifest.json', 'app-build-manifest.json', 'react-loadable-manifest.json', 'app-path-routes-manifest.json', 'BUILD_ID', 'export-detail.json', 'next-server.js.nft.json', 'next-minimal-server.js.nft.json']) {
  fs.rmSync(path.join(DIST, junk), { recursive: true, force: true });
}

const exts = new Set(['.html', '.js', '.css', '.txt', '.json', '.webmanifest', '.xml']);
let n = 0;
for (const f of walk(DIST)) {
  if (!exts.has(path.extname(f))) continue;
  const s = fs.readFileSync(f, 'utf8');
  const r = s.replace(/\/_next\//g, '/assets/');
  if (r !== s) { fs.writeFileSync(f, r); n++; }
}

if (!fs.existsSync(path.join(DIST, '.htaccess'))) fs.copyFileSync(path.resolve('public/.htaccess'), path.join(DIST, '.htaccess'));
console.log(`postbuild: _next → assets, rewrote ${n} files. dist/ is ready to upload to public_html.`);
