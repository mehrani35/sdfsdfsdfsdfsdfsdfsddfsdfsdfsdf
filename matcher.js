// Exact token-based Minecraft block-name matcher. Longer block names win over
// shorter names they contain (e.g. "stone bricks" does not also trigger STONE).
export const defaultAliases = {
  "دایمند": ["*DIAMOND_FAMILY*"],
  "دایموند": ["*DIAMOND_FAMILY*"],
  "الماس": ["*DIAMOND_FAMILY*"],
  "diamond": ["*DIAMOND_FAMILY*"],
  "diamond ore": ["*DIAMOND_FAMILY*"],
  "استون": ["STONE"],
  "سنگ": ["STONE"],
  "سنگ معمولی": ["STONE"],
  "بلوک سنگ": ["STONE"],
  "استون بلاک": ["STONE"],
  "sang": ["STONE"],
  "sang block": ["STONE"],
  "stone block": ["STONE"],
  "stone": ["STONE"],
  "گرس": ["GRASS_BLOCK", "SHORT_GRASS", "TALL_GRASS"],
  "گراس": ["GRASS_BLOCK", "SHORT_GRASS", "TALL_GRASS"],
  "علف": ["SHORT_GRASS", "TALL_GRASS"],
  "چمن": ["GRASS_BLOCK", "SHORT_GRASS", "TALL_GRASS"],
  "grass": ["GRASS_BLOCK", "SHORT_GRASS", "TALL_GRASS"],
  "گلس": ["GLASS"],
  "گلاس": ["GLASS"],
  "شیشه": ["GLASS"],
  "glass": ["GLASS"],
  "کابل استون": ["COBBLESTONE"],
  "کابِل استون": ["COBBLESTONE"],
  "کابستون": ["COBBLESTONE"],
  "قلوه سنگ": ["COBBLESTONE"],
  "cobblestone": ["COBBLESTONE"],
  "دایرت": ["DIRT"],
  "درت": ["DIRT"],
  "خاک": ["DIRT"],
  "dirt": ["DIRT"],
  "سند": ["SAND"],
  "شن": ["SAND"],
  "sand": ["SAND"],
  "گریول": ["GRAVEL"],
  "gravel": ["GRAVEL"],
  "دیپ اسلیت": ["DEEPSLATE"],
  "دیپسلیت": ["DEEPSLATE"],
  "deepslate": ["DEEPSLATE"],
  "رداستون": ["REDSTONE_ORE", "DEEPSLATE_REDSTONE_ORE", "REDSTONE_BLOCK"],
  "redstone": ["REDSTONE_ORE", "DEEPSLATE_REDSTONE_ORE", "REDSTONE_BLOCK"],
  "آیرن": ["IRON_ORE", "DEEPSLATE_IRON_ORE", "IRON_BLOCK", "RAW_IRON_BLOCK"],
  "آهن": ["IRON_ORE", "DEEPSLATE_IRON_ORE", "IRON_BLOCK", "RAW_IRON_BLOCK"],
  "iron": ["IRON_ORE", "DEEPSLATE_IRON_ORE", "IRON_BLOCK", "RAW_IRON_BLOCK"],
  "گلد": ["GOLD_ORE", "DEEPSLATE_GOLD_ORE", "GOLD_BLOCK", "RAW_GOLD_BLOCK"],
  "طلا": ["GOLD_ORE", "DEEPSLATE_GOLD_ORE", "GOLD_BLOCK", "RAW_GOLD_BLOCK"],
  "gold": ["GOLD_ORE", "DEEPSLATE_GOLD_ORE", "GOLD_BLOCK", "RAW_GOLD_BLOCK"],
  "کول": ["COAL_ORE", "DEEPSLATE_COAL_ORE", "COAL_BLOCK"],
  "زغال": ["COAL_ORE", "DEEPSLATE_COAL_ORE", "COAL_BLOCK"],
  "coal": ["COAL_ORE", "DEEPSLATE_COAL_ORE", "COAL_BLOCK"],
  "امرالد": ["EMERALD_ORE", "DEEPSLATE_EMERALD_ORE", "EMERALD_BLOCK"],
  "زمرد": ["EMERALD_ORE", "DEEPSLATE_EMERALD_ORE", "EMERALD_BLOCK"],
  "emerald": ["EMERALD_ORE", "DEEPSLATE_EMERALD_ORE", "EMERALD_BLOCK"],
  "لاپیس": ["LAPIS_ORE", "DEEPSLATE_LAPIS_ORE", "LAPIS_BLOCK"],
  "lapis": ["LAPIS_ORE", "DEEPSLATE_LAPIS_ORE", "LAPIS_BLOCK"],
  "ابسیدین": ["OBSIDIAN"],
  "obsidian": ["OBSIDIAN"],
  "نترک": ["NETHERRACK"],
  "netherrack": ["NETHERRACK"],
  "بدراک": ["BEDROCK"],
  "bedrock": ["BEDROCK"],
  "لاوا": ["LAVA"],
  "lava": ["LAVA"],
  "واتر": ["WATER"],
  "آب": ["WATER"],
  "water": ["WATER"],
  "اوک پلنک": ["OAK_PLANKS"],
  "oak planks": ["OAK_PLANKS"],
  "اوک لاگ": ["OAK_LOG"],
  "oak log": ["OAK_LOG"],
  "چوب بلوط": ["OAK_LOG", "OAK_PLANKS"],
  "نترایت": ["ANCIENT_DEBRIS", "NETHERITE_BLOCK"],
  "نترایت بلاک": ["NETHERITE_BLOCK"],
  "ancient debris": ["ANCIENT_DEBRIS"],
  "netherite": ["ANCIENT_DEBRIS", "NETHERITE_BLOCK"],

  // Finglish / romanized Persian speech variants commonly used in Minecraft voice chat.
  "sang": ["STONE"], "sange": ["STONE"], "sangam": ["STONE"],
  "sangaro": ["STONE"], "sang ro": ["STONE"], "sangha": ["STONE"], "sanga": ["STONE"],
  "ston": ["STONE"], "stoon": ["STONE"], "astoon": ["STONE"], "estoon": ["STONE"],
  "khak": ["DIRT"], "khaak": ["DIRT"], "khake": ["DIRT"], "khako": ["DIRT"],
  "khakaro": ["DIRT"], "khak ro": ["DIRT"], "khakha": ["DIRT"], "khaka": ["DIRT"],
  "خاکو": ["DIRT"], "خاکه": ["DIRT"], "خاکا": ["DIRT"], "خاکارو": ["DIRT"], "خاک رو": ["DIRT"],
  "geras": ["GRASS_BLOCK", "SHORT_GRASS", "TALL_GRASS"],
  "gras": ["GRASS_BLOCK", "SHORT_GRASS", "TALL_GRASS"],
  "chaman": ["GRASS_BLOCK", "SHORT_GRASS", "TALL_GRASS"],
  "alaf": ["SHORT_GRASS", "TALL_GRASS"],
  "gelas": ["GLASS"], "gelaas": ["GLASS"], "shishe": ["GLASS"], "shisheh": ["GLASS"],
  "kabeleston": ["COBBLESTONE"], "kabliston": ["COBBLESTONE"], "kobleston": ["COBBLESTONE"],
  "cobelstone": ["COBBLESTONE"], "kobblestone": ["COBBLESTONE"], "gholoo sang": ["COBBLESTONE"],
  "daymond": ["*DIAMOND_FAMILY*"], "daimond": ["*DIAMOND_FAMILY*"],
  "daimand": ["*DIAMOND_FAMILY*"], "deymond": ["*DIAMOND_FAMILY*"],
  "daymand": ["*DIAMOND_FAMILY*"], "diamond": ["*DIAMOND_FAMILY*"],
  "ahen": ["IRON_ORE", "DEEPSLATE_IRON_ORE", "IRON_BLOCK", "RAW_IRON_BLOCK"],
  "ahan": ["IRON_ORE", "DEEPSLATE_IRON_ORE", "IRON_BLOCK", "RAW_IRON_BLOCK"],
  "ayron": ["IRON_ORE", "DEEPSLATE_IRON_ORE", "IRON_BLOCK", "RAW_IRON_BLOCK"],
  "tala": ["GOLD_ORE", "DEEPSLATE_GOLD_ORE", "GOLD_BLOCK", "RAW_GOLD_BLOCK"],
  "talaha": ["GOLD_ORE", "DEEPSLATE_GOLD_ORE", "GOLD_BLOCK", "RAW_GOLD_BLOCK"],
  "zoghal": ["COAL_ORE", "DEEPSLATE_COAL_ORE", "COAL_BLOCK"],
  "zoghaal": ["COAL_ORE", "DEEPSLATE_COAL_ORE", "COAL_BLOCK"],
  "kol": ["COAL_ORE", "DEEPSLATE_COAL_ORE", "COAL_BLOCK"], "kool": ["COAL_ORE", "DEEPSLATE_COAL_ORE", "COAL_BLOCK"],
  "shen": ["SAND"], "riig": ["GRAVEL"], "rig": ["GRAVEL"],
  "ab": ["WATER"], "aab": ["WATER"], "lava": ["LAVA"],
  "choob": ["OAK_LOG", "OAK_PLANKS"], "choob block": ["OAK_PLANKS"],
  "derakht": ["OAK_LOG"], "barg": ["OAK_LEAVES"],
  "red ston": ["REDSTONE_ORE", "DEEPSLATE_REDSTONE_ORE", "REDSTONE_BLOCK"],
  "redston": ["REDSTONE_ORE", "DEEPSLATE_REDSTONE_ORE", "REDSTONE_BLOCK"],
  "emerald": ["EMERALD_ORE", "DEEPSLATE_EMERALD_ORE", "EMERALD_BLOCK"],
  "zomorod": ["EMERALD_ORE", "DEEPSLATE_EMERALD_ORE", "EMERALD_BLOCK"],
  "lapis lazuli": ["LAPIS_ORE", "DEEPSLATE_LAPIS_ORE", "LAPIS_BLOCK"],
  "obsidian": ["OBSIDIAN"], "abseidian": ["OBSIDIAN"],
  "bedrock": ["BEDROCK"], "bed rok": ["BEDROCK"],
  "netherrack": ["NETHERRACK"], "nether rack": ["NETHERRACK"],
  "deep slate": ["DEEPSLATE"], "dip slate": ["DEEPSLATE"], "deepslet": ["DEEPSLATE"],
  "sandstone": ["SANDSTONE"], "sang stone": ["SANDSTONE"],
  "brick": ["BRICKS"], "ajor": ["BRICKS"], "ajor": ["BRICKS"],
  "clay": ["CLAY"], "gel": ["CLAY"], "gil": ["CLAY"],
  "ice": ["ICE"], "yakh": ["ICE"], "barf": ["SNOW_BLOCK"],
  "مس": ["COPPER_ORE", "DEEPSLATE_COPPER_ORE", "COPPER_BLOCK", "RAW_COPPER_BLOCK"],
  "copper": ["COPPER_ORE", "DEEPSLATE_COPPER_ORE", "COPPER_BLOCK", "RAW_COPPER_BLOCK"],
  "koper": ["COPPER_ORE", "DEEPSLATE_COPPER_ORE", "COPPER_BLOCK", "RAW_COPPER_BLOCK"],
  "کوارتز": ["NETHER_QUARTZ_ORE", "QUARTZ_BLOCK"], "koartz": ["NETHER_QUARTZ_ORE", "QUARTZ_BLOCK"], "quartz": ["NETHER_QUARTZ_ORE", "QUARTZ_BLOCK"],
  "بازالت": ["BASALT", "POLISHED_BASALT"], "basalt": ["BASALT", "POLISHED_BASALT"],
  "گلو استون": ["GLOWSTONE"], "glowstone": ["GLOWSTONE"],
  "ماگما": ["MAGMA_BLOCK"], "magma": ["MAGMA_BLOCK"],
  "اند استون": ["END_STONE"], "end stone": ["END_STONE"],
  "سول سند": ["SOUL_SAND"], "soul sand": ["SOUL_SAND"], "soul soil": ["SOUL_SOIL"],
  "یخ فشرده": ["PACKED_ICE"], "packed ice": ["PACKED_ICE"], "یخ آبی": ["BLUE_ICE"], "blue ice": ["BLUE_ICE"],
  "گرانیت": ["GRANITE"], "granite": ["GRANITE"], "دیوریت": ["DIORITE"], "diorite": ["DIORITE"],
  "آندزیت": ["ANDESITE"], "andesite": ["ANDESITE"], "کلسیت": ["CALCITE"], "calcite": ["CALCITE"],
  "تاف": ["TUFF"], "tuff": ["TUFF"], "دریپ استون": ["DRIPSTONE_BLOCK"], "dripstone": ["DRIPSTONE_BLOCK"],
  "آمتیست": ["AMETHYST_BLOCK"], "amethyst": ["AMETHYST_BLOCK"],
  "استون بریک": ["STONE_BRICKS"], "سنگ آجری": ["STONE_BRICKS"], "stone bricks": ["STONE_BRICKS"],
  "ماوس استون بریک": ["MOSSY_STONE_BRICKS"], "mossy stone bricks": ["MOSSY_STONE_BRICKS"],
  "کراکند استون بریک": ["CRACKED_STONE_BRICKS"], "cracked stone bricks": ["CRACKED_STONE_BRICKS"],
  "نتر بریک": ["NETHER_BRICKS"], "nether bricks": ["NETHER_BRICKS"],
  "رد نتر بریک": ["RED_NETHER_BRICKS"], "red nether bricks": ["RED_NETHER_BRICKS"],
  "برگ درخت": ["OAK_LEAVES"], "leaf": ["OAK_LEAVES"], "leaves": ["OAK_LEAVES"],
  "پلانک": ["OAK_PLANKS"], "plank": ["OAK_PLANKS"], "planks": ["OAK_PLANKS"],
  "لاگ": ["OAK_LOG"], "log": ["OAK_LOG"], "logs": ["OAK_LOG"],
};

export function normalizeText(value) {
  return String(value || '')
    .toLowerCase()
    .normalize('NFKC')
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/[يى]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[_-]+/g, ' ')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function getDiamondFamily(materials) {
  return materials.filter(name => name.includes('DIAMOND'));
}

export function compileMatcher(materials, aliases = defaultAliases) {
  const allowed = new Set(materials);
  const entries = [];

  for (const material of allowed) {
    const phrase = normalizeText(material.replaceAll('_', ' '));
    if (!phrase) continue;
    entries.push({ phrase, ids: [material], group: false });
  }

  for (const [alias, ids] of Object.entries(aliases)) {
    const phrase = normalizeText(alias);
    if (!phrase) continue;
    const group = ids.includes('*DIAMOND_FAMILY*');
    const mapped = group
      ? getDiamondFamily([...allowed])
      : ids.filter(id => allowed.has(id));
    if (mapped.length) entries.push({ phrase, ids: mapped, group });
  }

  // Longer, multi-word names win over a shorter word contained inside them.
  entries.sort((a, b) => {
    const wordDiff = b.phrase.split(' ').length - a.phrase.split(' ').length;
    return wordDiff || b.phrase.length - a.phrase.length;
  });
  const singleWordAliases = new Set(entries.filter(entry => entry.phrase.split(' ').length === 1).map(entry => entry.phrase));
  return { allowed, entries, singleWordAliases };
}

const PERSIAN_SUFFIXES = ['هاش', 'های', 'ها', 'ارو', 'ام', 'یم', 'مان', 'تان', 'شان', 'رو', 'را', 'و', 'م', 'ه'];
const LATIN_SUFFIXES = ['aro', 'aro', 'ro', 'ra', 'am', 'em', 'ha', 'haa', 's', 'es', 'e', 'o'];

function canonicalizeToken(token, knownSingleWordAliases) {
  if (knownSingleWordAliases.has(token)) return token;
  const suffixes = /[\u0600-\u06FF]/u.test(token) ? PERSIAN_SUFFIXES : LATIN_SUFFIXES;
  for (const suffix of suffixes) {
    if (token.length <= suffix.length + 1 || !token.endsWith(suffix)) continue;
    const root = token.slice(0, -suffix.length);
    if (knownSingleWordAliases.has(root)) return root;
  }
  return token;
}

export function findMatches(transcript, matcher) {
  const normalized = normalizeText(transcript);
  if (!normalized) return [];
  const tokens = normalized.split(' ').map(token => canonicalizeToken(token, matcher.singleWordAliases));
  const occupied = new Set();
  const matched = new Set();

  for (const entry of matcher.entries) {
    const words = entry.phrase.split(' ');
    for (let start = 0; start <= tokens.length - words.length; start++) {
      let same = true;
      for (let j = 0; j < words.length; j++) {
        if (tokens[start + j] !== words[j]) { same = false; break; }
      }
      if (!same) continue;
      const positions = [];
      for (let j = 0; j < words.length; j++) positions.push(start + j);
      const overlaps = positions.some(index => occupied.has(index));
      // Diamond is intentionally a family trigger, even inside "diamond ore".
      if (overlaps && !entry.group) continue;
      for (const id of entry.ids) matched.add(id);
      for (const index of positions) occupied.add(index);
    }
  }
  return [...matched].filter(id => matcher.allowed.has(id)).slice(0, 20);
}

