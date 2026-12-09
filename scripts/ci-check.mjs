#!/usr/bin/env node
/**
 * SmartMall Automated CI Validation Runner
 * Runs unit tests, validates module syntax, verifies production build, and reports source metrics.
 */
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

function countFilesAndLines(dir, extRegex) {
  if (!fs.existsSync(dir)) return { files: 0, lines: 0 };
  let files = 0;
  let lines = 0;

  const walk = (current) => {
    for (const entry of fs.readdirSync(current)) {
      const fullPath = path.join(current, entry);
      const stat = fs.statSync(fullPath);
      if (stat.isDirectory()) {
        walk(fullPath);
      } else if (extRegex.test(entry)) {
        files += 1;
        lines += fs.readFileSync(fullPath, 'utf8').split('\n').length;
      }
    }
  };

  walk(dir);
  return { files, lines };
}

console.log('=== SmartMall CI Validation Pipeline ===');

const srcStats = countFilesAndLines('src', /\.(jsx?|tsx?|css|html)$/);
const testStats = countFilesAndLines('tests', /\.test\.js$/);
console.log(`Source: ${srcStats.files} files, ${srcStats.lines} LOC`);
console.log(`Tests:  ${testStats.files} test suites, ${testStats.lines} LOC`);

console.log('\n[1/2] Running unit tests...');
execSync('npm test', { stdio: 'inherit' });

console.log('\n[2/2] Running production Vite build...');
execSync('npm run build', { stdio: 'inherit' });

console.log('\nCI Validation Passed Successfully.');
