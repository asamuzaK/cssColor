/**
 * sync-wpt.js
 */
/* eslint-disable no-await-in-loop */

import fs from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';

const WPT_API_TREE =
  'https://api.github.com/repos/web-platform-tests/wpt/git/trees/master?recursive=1';
const WPT_RAW_BASE =
  'https://raw.githubusercontent.com/web-platform-tests/wpt/master/';
const OUTPUT_FILE_COMPUTED = path.resolve('test/wpt-computed-color.test.js');
const WPT_HTML_DIR = path.resolve('test/wpt');
const IGNORE_PATTERNS = [
  /currentcolor/i,
  /canvas|buttonface|field|highlight|mark/i,
  /light-dark/i
];
const SKIP_KEYS = [/var\(/i, /calc\(/i, /\dcq(?:[bhiw]|max|min)/i, /\dem/i];

const syncWptTests = async () => {
  console.log('Fetching WPT file list...');
  const treeRes = await fetch(WPT_API_TREE);
  if (!treeRes.ok) {
    throw new Error(`GitHub API Error: ${treeRes.status}`);
  }
  const treeData = await treeRes.json();
  const targetFiles = treeData.tree
    .filter(
      item =>
        item.path.startsWith('css/css-color/parsing/') &&
        (item.path.includes('color-computed') ||
          item.path.includes('out-of-gamut'))
    )
    .map(item => item.path);

  console.log(
    `Found ${targetFiles.length} test files. Downloading & extracting...`
  );
  await fs.rm(WPT_HTML_DIR, { recursive: true, force: true });
  await fs.mkdir(WPT_HTML_DIR, { recursive: true });
  const suites = [];
  for (const filePath of targetFiles) {
    const rawRes = await fetch(`${WPT_RAW_BASE}${filePath}`);
    if (!rawRes.ok) {
      continue;
    }
    const html = await rawRes.text();
    const fileName = path.basename(filePath);
    await fs.writeFile(path.join(WPT_HTML_DIR, fileName), html, 'utf8');
    const cases = [];
    const matchTests = html.match(/tests\s*=\s*(\[[\s\S]*?\n\])\s*;/);
    if (matchTests) {
      try {
        const evaluatedTests = vm.runInNewContext(`(${matchTests[1]})`);
        for (const test of evaluatedTests) {
          const input = test[0];
          const expected = test[1];
          if (!input || expected === undefined) {
            continue;
          }
          if (IGNORE_PATTERNS.some(p => p.test(input))) {
            continue;
          }

          let expectedExpr;
          if (Array.isArray(expected)) {
            expectedExpr = { type: 'array', values: expected };
          } else {
            expectedExpr = { type: 'string', value: String(expected) };
          }
          cases.push({ input, expectedExpr });
        }
      } catch (e) {
        console.warn(
          `Warning: Failed to evaluate tests array in ${filePath}:`,
          e.message
        );
      }
    }
    const regex =
      /test_computed_value\(\s*['"]color['"]\s*,\s*(['"])(.*?)\1\s*,\s*(?:(['"])(.*?)\3|(\[[^\]]+\]))\s*(?:,\s*['"].*?['"]\s*)?\)/g;
    let match;
    while ((match = regex.exec(html)) !== null) {
      const input = match[2];
      const stringExpected = match[4];
      const arrayExpected = match[5];

      let expectedExpr;
      if (arrayExpected) {
        try {
          const parsedArr = vm.runInNewContext(arrayExpected);
          expectedExpr = { type: 'array', values: parsedArr };
        } catch {
          continue;
        }
      } else if (stringExpected !== undefined) {
        expectedExpr = { type: 'string', value: stringExpected };
      } else {
        continue;
      }

      if (IGNORE_PATTERNS.some(p => p.test(input))) {
        continue;
      }
      if (!cases.some(c => c.input === input)) {
        cases.push({ input, expectedExpr });
      }
    }
    if (cases.length > 0) {
      suites.push({ file: fileName, cases });
    }
  }
  const lines = [
    '/**',
    ' * wpt-computed-color.test.js',
    ' * Auto-generated WPT css-color tests',
    ' */',
    '',
    "import { assert, describe, it } from 'vitest';",
    "import { resolve } from '../src/index.js';",
    ''
  ];
  for (const suite of suites) {
    lines.push(`describe('WPT: ${suite.file}', () => {`);
    for (const { input, expectedExpr } of suite.cases) {
      const safeInput = JSON.stringify(input);
      if (SKIP_KEYS.some(k => k.test(safeInput))) {
        lines.push(`  it.skip(${safeInput}, () => {`);
      } else {
        lines.push(`  it(${safeInput}, () => {`);
      }
      if (expectedExpr.type === 'string') {
        const safeExpected = JSON.stringify(expectedExpr.value);
        lines.push(
          `    assert.strictEqual(resolve(${safeInput}), ${safeExpected});`
        );
      } else {
        const safeValues = JSON.stringify(expectedExpr.values);
        lines.push(
          `    assert.ok(${safeValues}.includes(resolve(${safeInput})));`
        );
      }
      lines.push('  });', '');
    }
    lines.push('});', '');
  }
  await fs.writeFile(OUTPUT_FILE_COMPUTED, lines.join('\n'), 'utf8');
  console.log(
    `Saved HTML files to ${WPT_HTML_DIR} and generated ${OUTPUT_FILE_COMPUTED} with ${suites.length} test suites.`
  );
};

syncWptTests().catch(err => {
  console.error(err);
  process.exit(1);
});
