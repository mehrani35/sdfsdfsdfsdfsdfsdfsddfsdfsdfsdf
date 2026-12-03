import test from 'node:test';
import assert from 'node:assert/strict';
import { compileMatcher, findMatches, defaultAliases } from './matcher.js';

const blocks = [
  'STONE', 'STONE_BRICKS', 'SMOOTH_STONE', 'COBBLESTONE',
  'DIAMOND_ORE', 'DEEPSLATE_DIAMOND_ORE', 'DIAMOND_BLOCK',
  'GRASS_BLOCK', 'SHORT_GRASS', 'TALL_GRASS', 'GLASS',
  'IRON_ORE', 'DEEPSLATE_IRON_ORE', 'IRON_BLOCK', 'RAW_IRON_BLOCK'
];
const matcher = compileMatcher(blocks, defaultAliases);

test('matches more than one block name anywhere in a normal Persian sentence', () => {
  const result = new Set(findMatches('امروز رفتم غار استون کندم بعد دایمند پیدا کردم', matcher));
  for (const id of ['STONE', 'DIAMOND_ORE', 'DEEPSLATE_DIAMOND_ORE', 'DIAMOND_BLOCK']) {
    assert.ok(result.has(id), `expected ${id}`);
  }
});

test('diamond family includes ore, deepslate ore and diamond block', () => {
  assert.deepEqual(new Set(findMatches('Diamond', matcher)), new Set([
    'DIAMOND_ORE', 'DEEPSLATE_DIAMOND_ORE', 'DIAMOND_BLOCK'
  ]));
});

test('longer exact block name wins over a shorter contained name', () => {
  assert.deepEqual(findMatches('stone bricks', matcher), ['STONE_BRICKS']);
});

test('Persian grass alias maps to grass block and grass plants', () => {
  assert.deepEqual(new Set(findMatches('گرس', matcher)), new Set([
    'GRASS_BLOCK', 'SHORT_GRASS', 'TALL_GRASS'
  ]));
});

test('does not match stone inside the word cobblestone', () => {
  assert.deepEqual(findMatches('cobblestone', matcher), ['COBBLESTONE']);
});


test('matches Persian word سنگ as the exact Stone material', () => {
  assert.deepEqual(findMatches('امروز رفتم غار و سنگ پیدا کردم', matcher), ['STONE']);
});

test('matches Persian and English aliases in the same sentence', () => {
  const result = new Set(findMatches('سنگ کندم بعد Diamond پیدا کردم', matcher));
  for (const id of ['STONE', 'DIAMOND_ORE', 'DEEPSLATE_DIAMOND_ORE', 'DIAMOND_BLOCK']) {
    assert.ok(result.has(id), `expected ${id}`);
  }
});

test('does not match سنگ inside a longer Persian word such as سنگین', () => {
  assert.deepEqual(findMatches('امروز خیلی سنگین بود', matcher), []);
});

test('matches spoken Persian pronunciation sang as Stone', () => {
  assert.deepEqual(findMatches('من sang پیدا کردم', matcher), ['STONE']);
});
