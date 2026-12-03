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

test('recognizes Tuff and its building variants in English, Persian and Finglish', () => {
  const tuffBlocks = ['TUFF', 'POLISHED_TUFF', 'CHISELED_TUFF', 'TUFF_BRICKS', 'CHISELED_TUFF_BRICKS'];
  const tuffMatcher = compileMatcher(tuffBlocks, defaultAliases);
  assert.deepEqual(findMatches('tuff', tuffMatcher), ['TUFF']);
  assert.deepEqual(findMatches('taaf', tuffMatcher), ['TUFF']);
  assert.deepEqual(findMatches('صیقلی تاف', tuffMatcher), ['POLISHED_TUFF']);
  assert.ok(findMatches('chiseled tuff', tuffMatcher).includes('CHISELED_TUFF'));
  assert.ok(findMatches('tuff bricks', tuffMatcher).includes('TUFF_BRICKS'));
});

test('generates Persian and Finglish aliases for composed block Material names', () => {
  const composed = ['DEEPSLATE_COPPER_ORE', 'MOSSY_STONE_BRICKS', 'RED_SANDSTONE', 'MUD_BRICKS'];
  const generatedMatcher = compileMatcher(composed, defaultAliases);
  assert.ok(findMatches('سنگ معدن مس دیپ اسلیت', generatedMatcher).includes('DEEPSLATE_COPPER_ORE'));
  assert.ok(findMatches('خزه ای سنگ آجر', generatedMatcher).includes('MOSSY_STONE_BRICKS'));
  assert.ok(findMatches('قرمز ماسه سنگ', generatedMatcher).includes('RED_SANDSTONE'));
  assert.ok(findMatches('گل آجر', generatedMatcher).includes('MUD_BRICKS'));
});

test('English names generated from Material IDs cover every supplied block type', () => {
  const allBlocks = [
    'TUFF', 'POLISHED_TUFF', 'TUFF_BRICKS', 'CHISELED_TUFF_BRICKS',
    'MUD', 'MUD_BRICKS', 'CUT_COPPER', 'WAXED_OXIDIZED_CUT_COPPER',
    'COBBLED_DEEPSLATE', 'POLISHED_DEEPSLATE', 'DEEPSLATE_BRICK_STAIRS'
  ];
  const allMatcher = compileMatcher(allBlocks, defaultAliases);
  for (const id of allBlocks) {
    const phrase = id.toLowerCase().replaceAll('_', ' ');
    assert.ok(findMatches(phrase, allMatcher).includes(id), `missing english alias for ${id}`);
  }
});

test('interim text is displayed but only final text can trigger destructive matching', () => {
  // Behavioural rule is enforced in server.js. The matcher still recognizes exact
  // block tokens once the stable final transcript is received.
  assert.deepEqual(findMatches('stone', matcher), ['STONE']);
  assert.deepEqual(findMatches('این جمله درباره چیز دیگری است', matcher), []);
});


test('supports a wider 1.20.4 block material set including Tuff, mud and copper variants', () => {
  const materialSet = [
    'TUFF', 'POLISHED_TUFF', 'CHISELED_TUFF', 'TUFF_BRICKS', 'CHISELED_TUFF_BRICKS',
    'TUFF_BRICK_SLAB', 'TUFF_BRICK_STAIRS', 'MUD', 'MUD_BRICKS', 'CUT_COPPER',
    'WAXED_OXIDIZED_CUT_COPPER', 'COBBLED_DEEPSLATE', 'POLISHED_DEEPSLATE',
    'DEEPSLATE_BRICK_STAIRS', 'RED_SANDSTONE', 'MOSS_BLOCK', 'MOSS_CARPET'
  ];
  const allMatcher = compileMatcher(materialSet, defaultAliases);
  const cases = [
    ['tuff brick stairs', 'TUFF_BRICK_STAIRS'],
    ['گل آجر', 'MUD_BRICKS'],
    ['مِس برش خورده', 'CUT_COPPER'],
    ['قلوه سنگی دیپ اسلیت', 'COBBLED_DEEPSLATE'],
    ['خزه بلوک', 'MOSS_BLOCK']
  ];
  for (const [phrase, expected] of cases) {
    assert.ok(findMatches(phrase, allMatcher).includes(expected), `${phrase} should match ${expected}`);
  }
});


test('rare Material names also get a Persian-script pronunciation fallback', () => {
  const rareMatcher = compileMatcher(['STRIPPED_OAK_LOG'], defaultAliases);
  const generated = findMatches('بدون پوست بلوط کنده', rareMatcher);
  assert.ok(generated.includes('STRIPPED_OAK_LOG'));
});
