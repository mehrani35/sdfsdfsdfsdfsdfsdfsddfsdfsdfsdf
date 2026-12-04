import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { compileMatcher, findMatches, defaultAliases } from './matcher.js';

const source = fs.readFileSync(new URL('./minecraft-blocks-1.20.4-fa.txt', import.meta.url), 'utf8');
const rows = source.split(/\r?\n/)
  .map(line => line.trim())
  .filter(line => line && !line.startsWith('#'))
  .map(line => {
    const split = line.indexOf('=');
    assert.ok(split > 0, `invalid dictionary row: ${line}`);
    return {
      material: line.slice(0, split).trim().toUpperCase(),
      alias: line.slice(split + 1).trim(),
    };
  });
const aliases = JSON.parse(fs.readFileSync(new URL('./block-aliases.json', import.meta.url), 'utf8'));
const allAliases = { ...defaultAliases, ...aliases };
const matcher = compileMatcher(rows.map(row => row.material), allAliases);

test('the supplied Minecraft 1.20.4 dictionary contains 1042 unique block identifiers', () => {
  assert.equal(rows.length, 1042);
  assert.equal(new Set(rows.map(row => row.material)).size, 1042);
});

test('every supplied Persian phonetic name matches its exact Material ID', () => {
  const failures = [];
  for (const row of rows) {
    const found = findMatches(row.alias, matcher);
    if (!found.includes(row.material)) failures.push(`${row.alias} => expected ${row.material}, got [${found.join(', ')}]`);
  }
  assert.deepEqual(failures, [], failures.slice(0, 20).join('\n'));
});

test('every supplied English block identifier matches its Material ID', () => {
  const failures = [];
  for (const row of rows) {
    const english = row.material.toLowerCase().replaceAll('_', ' ');
    const found = findMatches(english, matcher);
    if (!found.includes(row.material)) failures.push(`${english} => expected ${row.material}, got [${found.join(', ')}]`);
  }
  assert.deepEqual(failures, [], failures.slice(0, 20).join('\n'));
});
