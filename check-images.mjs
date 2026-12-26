#!/usr/bin/env node

// Fails the build when the site points at an image in /public that does not exist.
// Names are compared exactly, because production is case-sensitive and macOS is not.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));

const SOURCE_DIRS = ['app', 'components', 'lib'];
const IMAGE_PATH = /(['"`])(\/[^'"`\s$]+\.(?:avif|gif|ico|jpe?g|png|svg|webp))\1/gi;

function listFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const fullPath = path.join(dir, entry.name);
    return entry.isDirectory() ? listFiles(fullPath) : [fullPath];
  });
}

const publicDir = path.join(ROOT, 'public');
const available = new Set(
  listFiles(publicDir).map(file => `/${path.relative(publicDir, file).split(path.sep).join('/')}`)
);

const missing = [];
let checked = 0;

for (const dir of SOURCE_DIRS) {
  for (const file of listFiles(path.join(ROOT, dir))) {
    if (!/\.(ts|tsx|js|jsx)$/.test(file)) continue;
    fs.readFileSync(file, 'utf8')
      .split('\n')
      .forEach((line, index) => {
        for (const match of line.matchAll(IMAGE_PATH)) {
          checked++;
          if (!available.has(match[2])) {
            missing.push(`${path.relative(ROOT, file)}:${index + 1}  ${match[2]}`);
          }
        }
      });
  }
}

if (missing.length > 0) {
  console.error(`❌ ${missing.length} image(s) used by the site are missing from public/:`);
  missing.forEach(item => console.error(`   ${item}`));
  process.exit(1);
}

console.log(`✅ All ${checked} image references exist`);
