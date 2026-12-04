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
  "تاف": ["TUFF"], "توف": ["TUFF"], "tuff": ["TUFF"], "taaf": ["TUFF"], "toof": ["TUFF"], "tuf": ["TUFF"], "دریپ استون": ["DRIPSTONE_BLOCK"], "dripstone": ["DRIPSTONE_BLOCK"],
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


// Token vocabulary used to synthesize Persian and Finglish names for every
// Bukkit block Material. Exact English Material identifiers are always
// included separately, so uncommon blocks still have complete English coverage.
const MATERIAL_PARTS = {
  stone: { fa: 'سنگ', fi: 'sang' },
  tuff: { fa: 'تاف', fi: 'taaf' },
  polished: { fa: 'صیقلی', fi: 'sayghali' },
  stripped: { fa: 'بدون پوست', fi: 'bedoone poost' },
  chiseled: { fa: 'تراش خورده', fi: 'tarash khorde' },
  deepslate: { fa: 'دیپ اسلیت', fi: 'dip eslate' },
  deep: { fa: 'عمیق', fi: 'amigh' },
  slate: { fa: 'اسلیت', fi: 'eslate' },
  copper: { fa: 'مس', fi: 'mes' },
  iron: { fa: 'آهن', fi: 'ahan' },
  gold: { fa: 'طلا', fi: 'tala' },
  diamond: { fa: 'الماس', fi: 'almas' },
  emerald: { fa: 'زمرد', fi: 'zomorod' },
  coal: { fa: 'زغال', fi: 'zoghal' },
  lapis: { fa: 'لاپیس', fi: 'lapis' },
  redstone: { fa: 'رداستون', fi: 'redstone' },
  quartz: { fa: 'کوارتز', fi: 'koartz' },
  amethyst: { fa: 'آمتیست', fi: 'amethyst' },
  ore: { fa: 'سنگ معدن', fi: 'sang madan' },
  block: { fa: 'بلوک', fi: 'block' },
  bricks: { fa: 'آجر', fi: 'ajor' },
  brick: { fa: 'آجر', fi: 'ajor' },
  mossy: { fa: 'خزه ای', fi: 'khazei' },
  cracked: { fa: 'ترک خورده', fi: 'tark khorde' },
  slab: { fa: 'اسلب', fi: 'eslab' },
  stairs: { fa: 'پله', fi: 'pele' },
  wall: { fa: 'دیوار', fi: 'divar' },
  fence: { fa: 'حصار', fi: 'hesar' },
  gate: { fa: 'دروازه', fi: 'darvaze' },
  door: { fa: 'در', fi: 'dar' },
  trapdoor: { fa: 'دریچه', fi: 'dariche' },
  button: { fa: 'دکمه', fi: 'dokme' },
  pressure: { fa: 'فشاری', fi: 'feshari' },
  plate: { fa: 'صفحه', fi: 'safhe' },
  stairs: { fa: 'پله', fi: 'pele' },
  sand: { fa: 'شن', fi: 'shen' },
  sandstone: { fa: 'ماسه سنگ', fi: 'masesang' },
  red: { fa: 'قرمز', fi: 'ghermez' },
  blue: { fa: 'آبی', fi: 'abi' },
  green: { fa: 'سبز', fi: 'sabz' },
  yellow: { fa: 'زرد', fi: 'zard' },
  white: { fa: 'سفید', fi: 'sefid' },
  black: { fa: 'سیاه', fi: 'siah' },
  orange: { fa: 'نارنجی', fi: 'narengi' },
  purple: { fa: 'بنفش', fi: 'banafsh' },
  pink: { fa: 'صورتی', fi: 'soorati' },
  gray: { fa: 'خاکستری', fi: 'khakestari' },
  grey: { fa: 'خاکستری', fi: 'khakestari' },
  light: { fa: 'روشن', fi: 'roshan' },
  dark: { fa: 'تیره', fi: 'tire' },
  oak: { fa: 'بلوط', fi: 'baloot' },
  spruce: { fa: 'کاج', fi: 'kaj' },
  birch: { fa: 'غان', fi: 'ghan' },
  jungle: { fa: 'جنگلی', fi: 'jangali' },
  acacia: { fa: 'اقاقیا', fi: 'aghaqia' },
  dark: { fa: 'تیره', fi: 'tire' },
  mangrove: { fa: 'مانگرو', fi: 'mangrove' },
  cherry: { fa: 'شکوفه', fi: 'shokufe' },
  bamboo: { fa: 'بامبو', fi: 'bamboo' },
  planks: { fa: 'تخته', fi: 'takhte' },
  log: { fa: 'کنده', fi: 'kande' },
  wood: { fa: 'چوب', fi: 'choob' },
  leaves: { fa: 'برگ', fi: 'barg' },
  leaf: { fa: 'برگ', fi: 'barg' },
  grass: { fa: 'چمن', fi: 'chaman' },
  dirt: { fa: 'خاک', fi: 'khak' },
  coarse: { fa: 'زبر', fi: 'zebr' },
  rooted: { fa: 'ریشه دار', fi: 'rishe dar' },
  gravel: { fa: 'ریگ', fi: 'riig' },
  clay: { fa: 'رس', fi: 'res' },
  mud: { fa: 'گل', fi: 'gel' },
  cobbled: { fa: 'قلوه سنگی', fi: 'gholoo sangi' },
  calcite: { fa: 'کلسیت', fi: 'calcite' },
  dripstone: { fa: 'دریپ استون', fi: 'dripstone' },
  pointed: { fa: 'نوک تیز', fi: 'nok tiz' },
  hanging: { fa: 'آویزان', fi: 'avizan' },
  big: { fa: 'بزرگ', fi: 'bozorg' },
  small: { fa: 'کوچک', fi: 'koochak' },
  reinforced: { fa: 'تقویت شده', fi: 'taghviat shode' },
  deepslate: { fa: 'دیپ اسلیت', fi: 'dip eslate' },
  glass: { fa: 'شیشه', fi: 'shishe' },
  pane: { fa: 'شیشه نازک', fi: 'shishe nazok' },
  wool: { fa: 'پشم', fi: 'pashm' },
  carpet: { fa: 'فرش', fi: 'farsh' },
  concrete: { fa: 'بتن', fi: 'beton' },
  terracotta: { fa: 'سفال', fi: 'sofal' },
  glazed: { fa: 'لعاب دار', fi: 'labdar' },
  powder: { fa: 'پودر', fi: 'powder' },
  ice: { fa: 'یخ', fi: 'yakh' },
  packed: { fa: 'فشرده', fi: 'feshorde' },
  snow: { fa: 'برف', fi: 'barf' },
  water: { fa: 'آب', fi: 'aab' },
  lava: { fa: 'لاوا', fi: 'lava' },
  obsidian: { fa: 'ابسیدین', fi: 'obsidian' },
  basalt: { fa: 'بازالت', fi: 'bazalt' },
  netherrack: { fa: 'نترک', fi: 'netherrack' },
  nether: { fa: 'نذر', fi: 'nether' },
  end: { fa: 'اند', fi: 'end' },
  soul: { fa: 'روح', fi: 'rooh' },
  magma: { fa: 'ماگما', fi: 'magma' },
  glowstone: { fa: 'گلو استون', fi: 'glowstone' },
  torch: { fa: 'مشعل', fi: 'mashal' },
  lantern: { fa: 'فانوس', fi: 'fanoos' },
  sea: { fa: 'دریا', fi: 'darya' },
  prismarine: { fa: 'پریزمارین', fi: 'prismarine' },
  coral: { fa: 'مرجان', fi: 'marjan' },
  sponge: { fa: 'اسفنج', fi: 'esfenj' },
  hay: { fa: 'کاه', fi: 'kah' },
  moss: { fa: 'خزه', fi: 'khazeh' },
  pumpkin: { fa: 'کدو', fi: 'kadoo' },
  melon: { fa: 'خربزه', fi: 'kharboze' },
  cactus: { fa: 'کاکتوس', fi: 'kaktus' },
  flower: { fa: 'گل', fi: 'gol' },
  azalea: { fa: 'آزالیا', fi: 'azalia' },
  root: { fa: 'ریشه', fi: 'rishe' },
  stem: { fa: 'ساقه', fi: 'saghe' },
  wart: { fa: 'قارچ', fi: 'gharch' },
  mushroom: { fa: 'قارچ', fi: 'gharch' },
  bookshelf: { fa: 'قفسه کتاب', fi: 'ghafase ketab' },
  book: { fa: 'کتاب', fi: 'ketab' },
  chest: { fa: 'صندوق', fi: 'sandogh' },
  barrel: { fa: 'بشکه', fi: 'boshe' },
  furnace: { fa: 'کوره', fi: 'koore' },
  crafting: { fa: 'ساخت', fi: 'sakht' },
  table: { fa: 'میز', fi: 'miz' },
  anvil: { fa: 'سندان', fi: 'sandan' },
  cauldron: { fa: 'دیگ', fi: 'dig' },
  beacon: { fa: 'بیکن', fi: 'bikon' },
  bed: { fa: 'تخت', fi: 'takht' },
  bell: { fa: 'زنگ', fi: 'zang' },
  banner: { fa: 'پرچم', fi: 'parcham' },
  candle: { fa: 'شمع', fi: 'sham' },
  chain: { fa: 'زنجیر', fi: 'zanjir' },
  copper: { fa: 'مس', fi: 'mes' },
  cut: { fa: 'برش خورده', fi: 'boresh khorde' },
  oxidized: { fa: 'اکسید شده', fi: 'oxide shode' },
  weathered: { fa: 'هوازده', fi: 'havazade' },
  waxed: { fa: 'مومی', fi: 'moomi' },
  lightning: { fa: 'صاعقه', fi: 'saeghe' },
};

function addAlias(target, phrase, material) {
  const key = normalizeText(phrase);
  if (!key) return;
  const current = target[key] || (target[key] = []);
  if (!current.includes(material)) current.push(material);
}

function transliterateEnglishToPersian(phrase) {
  const digraphs = [
    ['sh', 'ش'], ['ch', 'چ'], ['zh', 'ژ'], ['kh', 'خ'], ['gh', 'غ'],
    ['ph', 'ف'], ['th', 'ت'], ['oo', 'و'], ['ee', 'ی'], ['ea', 'ی'],
    ['ai', 'ای'], ['ay', 'ای'], ['ow', 'او'], ['ou', 'او'], ['ck', 'ک']
  ];
  const letters = {
    a: 'ا', b: 'ب', c: 'ک', d: 'د', e: 'ه', f: 'ف', g: 'گ', h: 'ه',
    i: 'ی', j: 'ج', k: 'ک', l: 'ل', m: 'م', n: 'ن', o: 'ا', p: 'پ',
    q: 'ک', r: 'ر', s: 'س', t: 'ت', u: 'او', v: 'و', w: 'و', x: 'کس',
    y: 'ی', z: 'ز'
  };
  const words = String(phrase || '').toLowerCase().split(/[^a-z]+/).filter(Boolean);
  return words.map(word => {
    let output = '';
    for (let index = 0; index < word.length;) {
      const pair = word.slice(index, index + 2);
      const found = digraphs.find(([source]) => source === pair);
      if (found) {
        output += found[1];
        index += 2;
      } else {
        output += letters[word[index]] || '';
        index += 1;
      }
    }
    return output;
  }).join(' ');
}

function generateMaterialAliases(materials) {
  const generated = Object.create(null);
  for (const material of materials) {
    const parts = material.toLowerCase().split('_');
    const english = parts.join(' ');
    if (parts.length === 1) {
      if (MATERIAL_PARTS[parts[0]]) {
        addAlias(generated, MATERIAL_PARTS[parts[0]].fa, material);
        addAlias(generated, MATERIAL_PARTS[parts[0]].fi, material);
      } else {
        addAlias(generated, transliterateEnglishToPersian(english), material);
      }
      continue;
    }
    addAlias(generated, english, material);
    addAlias(generated, parts.join(''), material);

    // Ensure every remaining Paper block Material also has a Persian-script
    // pronunciation fallback, even when its exact translation is not in the
    // hand-curated Minecraft vocabulary table yet.
    addAlias(generated, transliterateEnglishToPersian(english), material);

    if (!parts.every(part => MATERIAL_PARTS[part])) continue;
    const faParts = parts.map(part => MATERIAL_PARTS[part].fa);
    const fiParts = parts.map(part => MATERIAL_PARTS[part].fi);
    addAlias(generated, faParts.join(' '), material);
    addAlias(generated, faParts.slice().reverse().join(' '), material);
    addAlias(generated, fiParts.join(' '), material);
    addAlias(generated, fiParts.slice().reverse().join(' '), material);
  }
  return generated;
}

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

  const allAliases = { ...generateMaterialAliases([...allowed]), ...aliases };
  for (const [alias, ids] of Object.entries(allAliases)) {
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
  const knownPhraseTokens = new Set(entries.flatMap(entry => entry.phrase.split(' ')));
  return { allowed, entries, singleWordAliases, knownPhraseTokens };
}

const PERSIAN_SUFFIXES = ['هاش', 'های', 'ها', 'ارو', 'ام', 'یم', 'مان', 'تان', 'شان', 'رو', 'را', 'و', 'م', 'ه'];
const LATIN_SUFFIXES = ['aro', 'aro', 'ro', 'ra', 'am', 'em', 'ha', 'haa', 's', 'es', 'e', 'o'];

function canonicalizeToken(token, knownSingleWordAliases, knownPhraseTokens) {
  // Never strip a suffix from a token that is itself part of a known block name.
  // This protects words such as "بلو" (blue), "گلو" (glow), and "vines".
  if (knownSingleWordAliases.has(token) || knownPhraseTokens.has(token)) return token;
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
  const tokens = normalized.split(' ').map(token => canonicalizeToken(token, matcher.singleWordAliases, matcher.knownPhraseTokens));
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

