import test from 'node:test';
import assert from 'node:assert/strict';
import { compileMatcher, findMatches, defaultAliases } from './matcher.js';

const blocks = [
  'STONE', 'STONE_BRICKS', 'SMOOTH_STONE', 'COBBLESTONE',
  'DIAMOND_ORE', 'DEEPSLATE_DIAMOND_ORE', 'DIAMOND_BLOCK',
  'GRASS_BLOCK', 'SHORT_GRASS', 'TALL_GRASS', 'GLASS',
  'IRON_ORE', 'DEEPSLATE_IRON_ORE', 'IRON_BLOCK', 'RAW_IRON_BLOCK',
  'DIRT', 'SAND', 'GRAVEL', 'OAK_LOG', 'OAK_PLANKS', 'OAK_LEAVES', 'REDSTONE_ORE',
  'DEEPSLATE_REDSTONE_ORE', 'REDSTONE_BLOCK', 'GOLD_ORE', 'DEEPSLATE_GOLD_ORE',
  'GOLD_BLOCK', 'RAW_GOLD_BLOCK', 'COPPER_ORE', 'DEEPSLATE_COPPER_ORE', 'COPPER_BLOCK', 'RAW_COPPER_BLOCK',
  'NETHER_QUARTZ_ORE', 'QUARTZ_BLOCK', 'BASALT', 'POLISHED_BASALT', 'GLOWSTONE', 'MAGMA_BLOCK', 'END_STONE',
  'SOUL_SAND', 'SOUL_SOIL', 'PACKED_ICE', 'BLUE_ICE', 'GRANITE', 'DIORITE', 'ANDESITE', 'CALCITE', 'TUFF',
  'DRIPSTONE_BLOCK', 'AMETHYST_BLOCK', 'STONE_BRICKS', 'MOSSY_STONE_BRICKS', 'CRACKED_STONE_BRICKS', 'NETHER_BRICKS', 'RED_NETHER_BRICKS', 'COAL_ORE', 'DEEPSLATE_COAL_ORE', 'COAL_BLOCK',
  'EMERALD_ORE', 'DEEPSLATE_EMERALD_ORE', 'EMERALD_BLOCK', 'BRICKS', 'CLAY', 'ICE', 'SNOW_BLOCK'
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


test('matches romanized Persian Finglish block names in a natural sentence', () => {
  const result = new Set(findMatches('emrooz raftam ghaar sangam kande boodam bad daymond peyda kardam', matcher));
  assert.ok(result.has('STONE'));
  assert.ok(result.has('DIAMOND_ORE'));
});

test('matches Finglish object suffixes without fuzzy substring matching', () => {
  assert.deepEqual(findMatches('sangaro kande boodam', matcher), ['STONE']);
  assert.deepEqual(findMatches('khak ro rikhtam', matcher), ['DIRT']);
  assert.deepEqual(findMatches('khake khune', matcher), ['DIRT']);
  assert.deepEqual(findMatches('sangin bood', matcher), []);
  assert.deepEqual(findMatches('khaki bood', matcher), []);
});

test('matches Persian object suffixes and plural forms', () => {
  assert.deepEqual(findMatches('سنگو کندم', matcher), ['STONE']);
  assert.deepEqual(findMatches('خاکارو برداشتم', matcher), ['DIRT']);
});

test('matches common romanized Minecraft vocabulary', () => {
  const expected = {
    'geras': ['GRASS_BLOCK', 'SHORT_GRASS', 'TALL_GRASS'],
    'gelas': ['GLASS'],
    'kabeleston': ['COBBLESTONE'],
    'khake': ['DIRT'],
    'ayron': ['IRON_ORE', 'DEEPSLATE_IRON_ORE', 'IRON_BLOCK', 'RAW_IRON_BLOCK']
  };
  for (const [phrase, ids] of Object.entries(expected)) {
    assert.deepEqual(new Set(findMatches(phrase, matcher)), new Set(ids), phrase);
  }
});


test('matches common Nether and building block aliases in English, Persian and Finglish', () => {
  const cases = [
    ['copper', ['COPPER_ORE', 'DEEPSLATE_COPPER_ORE', 'COPPER_BLOCK', 'RAW_COPPER_BLOCK']],
    ['koartz', ['NETHER_QUARTZ_ORE', 'QUARTZ_BLOCK']],
    ['basalt', ['BASALT']],
    ['glowstone', ['GLOWSTONE']],
    ['سنگ آجری', ['STONE_BRICKS']],
    ['mossy stone bricks', ['MOSSY_STONE_BRICKS']],
    ['blue ice', ['BLUE_ICE']]
  ];
  for (const [phrase, ids] of cases) {
    assert.deepEqual(new Set(findMatches(phrase, matcher)), new Set(ids), phrase);
  }
});
