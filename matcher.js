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
  "netherite": ["ANCIENT_DEBRIS", "NETHERITE_BLOCK"]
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
  return { allowed, entries };
}

export function findMatches(transcript, matcher) {
  const normalized = normalizeText(transcript);
  if (!normalized) return [];
  const tokens = normalized.split(' ');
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

