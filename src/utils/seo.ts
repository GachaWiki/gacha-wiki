// Centralized SEO Configuration and Utilities with TypeScript
// This file manages all SEO-related functionality across games with proper type safety

import { SITE } from '../consts';
import { getGameById } from '../data/games';

// Local lookups into the single game registry (src/data/games.ts).
// Replaces the old consts.GAMES shim; each game is read once here.
const g = (id: string) => {
  const game = getGameById(id);
  if (!game) throw new Error(`Unknown game id in seo.ts: ${id}`);
  return game;
};
const zoneNova = g('zone-nova');
const silverAndBlood = g('silver-and-blood');
const horizonWalker = g('horizon-walker');
const stellaSora = g('stella-sora');
const bustyBurst = g('busty-burst');
const taimaninSquad = g('taimanin-squad');
const lastOriginGlobal = g('last-origin-global');
const makeDrama = g('make-drama');
const desireImmortalRealm = g('desire-immortal-realm');
const starSavior = g('star-savior');
const rebellionGilgamesh = g('rebellion-gilgamesh');
const majo = g('majo');
const agentX = g('agent-x');
const geneSysAdam = g('gene-sys-adam');
const muvLuvGirlsGarden = g('muv-luv-girls-garden');
const brownDust2 = g('brown-dust-2');
const twinkleStarKnightsX = g('twinkle-star-knights-x');
const starLusts = g('star-lusts');
const edensRitterGrenze = g('edens-ritter-grenze');

// Type definitions for better code quality and IntelliSense
export interface SocialLinks {
  readonly github: string;
  readonly x: string;
  readonly discord?: string;
}

export interface GlobalSEOConfig {
  readonly siteName: string;
  readonly author: string;
  readonly defaultImage: string;
  readonly social: SocialLinks;
}

export interface GameSEOConfig {
  readonly gameName: string;
  readonly keywords: readonly string[];
  readonly themeColor: string;
  readonly description: string;
  readonly genres: readonly string[];
  readonly platform: string;
  // Optional VideoGame structured-data enrichment
  readonly alternateName?: readonly string[];
  readonly inLanguage?: string;
  readonly availableLanguage?: readonly string[];
  readonly playMode?: string;
}

export interface StructuredDataGame {
  readonly '@context': 'https://schema.org';
  readonly '@type': 'VideoGame';
  readonly name: string;
  readonly description: string;
  readonly genre: readonly string[];
  readonly platform: string;
  readonly url?: string;
  readonly alternateName?: readonly string[];
  readonly inLanguage?: string;
  readonly availableLanguage?: readonly string[];
  readonly playMode?: string;
  readonly publisher: {
    readonly '@type': 'Organization';
    readonly name: string;
    readonly sameAs?: readonly string[];
    readonly additionalType?: string;
  };
  readonly offers: {
    readonly '@type': 'Offer';
    readonly price: string;
    readonly priceCurrency: string;
    readonly availability: string;
  };
}

export interface StructuredDataCharacter {
  readonly '@context': 'https://schema.org';
  readonly '@type': 'VideoGameCharacter';
  readonly name: string;
  readonly description: string;
  readonly image?: string;
  readonly isPartOf: {
    readonly '@type': 'VideoGame';
    readonly name: string;
  };
  readonly additionalProperty: readonly {
    readonly '@type': 'PropertyValue';
    readonly name: string;
    readonly value: string;
  }[];
}

// Global SEO Configuration (imported from consts.ts)
export const GLOBAL_SEO: GlobalSEOConfig = {
  siteName: SITE.TITLE,
  author: SITE.AUTHOR,
  defaultImage: SITE.DEFAULT_IMAGE,
  social: {
    github: SITE.SOCIAL.GITHUB,
    x: SITE.SOCIAL.X,
    discord: SITE.SOCIAL.DISCORD,
  },
} as const;

// Open Source Project Keywords for enhanced discoverability
export const OPEN_SOURCE_KEYWORDS = [
  'open source',
  'github',
  'free wiki',
  'community project',
  'open source wiki',
  'free game guides',
  'tier list maker',
  'team builder',
  'gacha calculator',
  'free gacha tools',
  // Clock/Reset time keywords (high search volume across all games)
  'gacha daily reset',
  'gacha reset time',
  'gacha reset times',
  'gacha server time',
  'gacha game timer',
  'gacha game reset time',
  'gacha time reset',
  'gacha reset',
  'daily reset',
  'server reset time',
  'gacha wiki',
  'gachawiki',
  'gacha game database',
  'gacha game wiki',
] as const;

// Game-specific SEO configurations with proper typing
const GAME_SEO_CONFIG: Record<string, GameSEOConfig> = {
  [zoneNova.id]: {
    gameName: zoneNova.name,
    keywords: [
      // Core game names and variations (from GSC search data)
      zoneNova.name,
      'zone nova',
      'zonenova',
      'zone-nova',
      'zona nova',
      'zone nove',
      'zeno nova',
      'nova zone',
      // Japanese keywords (high search volume)
      'ゾーンノヴァ',
      'ゾーンノヴァ 最強',
      'ゾーンノヴァ wiki',
      'ゾーンノヴァ 攻略',
      'ゾーンノヴァ コード',
      'zonenova コード',
      // Tier list keywords
      'zone nova tier list',
      'zone nova tier',
      'tier list zone nova',
      'zonenova tier list',
      'zonenova tier',
      'nova zone tier list',
      'zone nova tier list 2025',
      'character tier list',
      'best characters',
      'top tier characters',
      'worst characters',
      'characters to avoid',
      'SSR characters',
      'character ranking',
      // Build and guide keywords
      'zone nova build',
      'zone nova builds',
      'zone nova guide',
      'zone nova characters',
      'zone nova wiki',
      'zone nova database',
      'zone nova tips',
      'character builds',
      'meta builds',
      'beginner guide',
      // Code keywords (high CTR)
      'zone nova code',
      'zone nova codes',
      'zone nova redeem code',
      'code zone nova',
      'redeem code zone nova',
      'kode redeem zone nova',
      'zone nova シリアル コード',
      // Game mechanics
      'damage mechanics',
      'skill guide',
      'team composition',
      'team synergy',
      'zone nova team',
      'memory cards',
      'memories guide',
      'best memories',
      'rifts strategy',
      'node tree',
      'awakening materials',
      'damage calculator',
      'pvp guide',
      'endgame content',
      // General gacha keywords
      'gacha game',
      'character guides',
      'game wiki',
      'RPG',
      'hero collection',
      'gacha strategy',
      'mobile RPG',
      'anime game',
      'zone nova reroll',
      'zone nova download',
      'zone nova game',
    ] as const,
    themeColor: zoneNova.themeColor,
    description: `Complete guide and wiki for ${zoneNova.name} gacha game with character guides, damage mechanics, and more`,
    genres: ['RPG', 'Gacha', 'Strategy'] as const,
    platform: 'Mobile',
  },
  [silverAndBlood.id]: {
    gameName: silverAndBlood.name,
    keywords: [
      // Core game names and variations
      silverAndBlood.name,
      'silver and blood',
      'silver blood',
      'sab',
      'blood and silver',
      'silver & blood',
      // Tier list keywords (CRITICAL - currently ranking position 31-59)
      'silver and blood tier list',
      'silver and blood tier',
      'tier list silver and blood',
      'silver and blood tier list 2025',
      'blood and silver tier list',
      'sab tier list',
      'silver blood tier list',
      'best characters silver and blood',
      'worst characters silver and blood',
      'characters to avoid',
      'bad characters',
      'low tier characters',
      'skip characters',
      'reroll guide',
      'reroll tier list',
      // Wiki and guide keywords
      'silver and blood wiki',
      'silver and blood characters',
      'silver and blood guide',
      'silver blood wiki',
      'sab wiki',
      'silver and blood database',
      'silver and blood builds',
      'silver and blood tips',
      'beginner guide',
      'character guide',
      // Character specific (from GSC data)
      'silver and blood dutchman revenge',
      "dutchman's revenge silver and blood",
      'silver and blood clan hunt',
      'silver and blood synergy',
      'silver and blood reset time',
      'silver and blood daily reset time',
      'silver and blood equipment',
      // Character names (from searches)
      'timeless aiona',
      'fleeting bella',
      'transcendent ami',
      'transcendent hati',
      'van helsing',
      'acappella',
      'gilrain silver and blood',
      'silver and blood ressa',
      'silver and blood limine',
      'silver and blood mass',
      'silver and blood julius',
      'silver and blood agnes',
      'silver and blood sirene',
      'silver and blood bella',
      // Game mechanics
      'vampire game',
      'vampire characters',
      'blood mechanics',
      'clan system',
      'clan hunt',
      'boss raids',
      'pvp arena',
      'character builds',
      'meta builds',
      'character tier list',
      'character ranking',
      'summon guide',
      // General gacha keywords
      'gacha game wiki',
      'gacha game',
      'character guides',
      'game wiki',
      'RPG',
      'dark fantasy gacha',
      'vampire gacha',
      'dark fantasy rpg',
      'gothic game',
      'mobile vampire game',
      'anime style game',
      'hero collection',
      'game strategy',
    ] as const,
    themeColor: silverAndBlood.themeColor,
    description: `Complete guide and wiki for ${silverAndBlood.name} - Dark fantasy vampire gacha game with character guides, builds, tier lists, and comprehensive game mechanics`,
    genres: ['RPG', 'Gacha', 'Strategy'] as const,
    platform: 'Mobile',
  },
  [horizonWalker.id]: {
    gameName: horizonWalker.name,
    keywords: [
      // Core game names and variations
      horizonWalker.name,
      'horizon walker',
      'horizonwalker',
      'hw',
      'hw wiki',
      // Japanese/Korean keywords (from GSC)
      'ホライゾンウォーカー',
      'ホライゾンウォーカー tier',
      'ホライゾンウォーカー ティア',
      '호라이즌 워커 티어',
      '호라이즌워커 티어',
      // Tier list keywords
      'horizon walker tier list',
      'horizon walker tier',
      'tier list horizon walker',
      'horizon walker tier list 2025',
      'horizonwalker tier list',
      'horizonwalker tier',
      'horizon walker character tier list',
      'horizon walker vanguard tier list',
      'horizon walker weapon tier list',
      'horizon walker meta',
      // Wiki and guide keywords
      'horizon walker wiki',
      'horizonwalker wiki',
      'horizon walker characters',
      'horizon walker guide',
      'horizon walker database',
      'horizon walker tips',
      'horizon walker strategies',
      'horizon walker beginner guide',
      'horizon walker game wiki',
      'horizon walker unofficial wiki',
      // Gift keywords (high search volume)
      'horizon walker gift guide',
      'horizon walker gifts',
      'horizon walker gift',
      'gift guide horizon walker',
      'horizon walker gift list',
      'horizon walker best gifts',
      'horizon walker affection',
      'horizon walker affection guide',
      // Character specific (from GSC top searches)
      'kim ga young horizon walker',
      'horizon walker kim ga young',
      'horizon walker yui',
      'yui horizon walker',
      'horizon walker bella',
      'horizon walker emilia',
      'horizon walker lisandria',
      'horizon walker kalina',
      'horizon walker osla',
      'horizon walker erneste',
      'yeon chae young',
      'yeon chae-young',
      'horizon walker yeon chae young',
      'so joo hee horizon walker',
      'horizon walker kaul',
      'horizon walker everette',
      'horizon walker marhim',
      'horizon walker vlissing',
      // Build keywords
      'horizon walker builds',
      'horizon walker build guide',
      'horizon walker emilia build',
      'horizon walker character builds',
      'mercenary builds',
      'meta builds',
      'character builds',
      // Game mechanics
      'horizon walker stigma',
      'horizon walker stigma guide',
      'horizon walker weapons',
      'horizon walker ap guide',
      'forsaken entities',
      'purified essence',
      'horizon walker purified essence',
      // General keywords
      'fantasy rpg gacha',
      'adventure gacha',
      'action rpg',
      'mobile rpg',
      'gacha game',
      'character guides',
      'game wiki',
      'RPG',
      'best characters',
      'top tier heroes',
      'character tier list',
      'endgame content',
      'pvp guide',
      'team composition',
      'horizon walker all characters',
      'horizon walker personajes',
    ] as const,
    themeColor: horizonWalker.themeColor,
    description: `Complete guide and wiki for ${horizonWalker.name} - Post-apocalyptic gacha RPG where humanity transcends mortality to battle Forsaken Entities through dimensional rifts`,
    genres: ['Fantasy RPG', 'Gacha', 'Adventure'] as const,
    platform: 'Mobile',
  },
  [stellaSora.id]: {
    gameName: stellaSora.name,
    keywords: [
      // Core game names and variations
      stellaSora.name,
      'stella sora',
      'stellasora',
      'stellar sora',
      'ステラソラ',
      // Wiki keywords (470 impressions, position 6.86 - needs improvement)
      'stella sora wiki',
      'stellasora wiki',
      'stellar sora wiki',
      'stella sora db',
      'stellasoradb',
      'stella sora database',
      'wiki stella sora',
      // Emblem keywords (high search volume - 129 clicks)
      'stella sora emblem',
      'stella sora emblem stats',
      'stella sora emblem stat',
      'stella sora emblem guide',
      'stella sora emblems',
      'emblem stella sora',
      'emblem sora',
      'sora emblem',
      'stella sora emblem build',
      'stella sora emblem list',
      // Quiz/Ascension keywords (119 clicks)
      'stella sora quiz',
      'stella sora quiz answers',
      'stella sora questions and answers',
      'stella sora question answer',
      'stella sora ascension qa',
      'stella sora ascension questions',
      'stella sora ascension answers',
      'stella sora monolith favorite number',
      "what's the monolith favorite number",
      'monolith favorite number stella sora',
      'how would you define aiming high stella sora',
      'what time do you think counts as staying up late stella sora',
      'take a guess which kind of trekker do i admire more',
      // Character builds (top searched)
      'stella sora shia build',
      'shia build stella sora',
      'stella sora fuyuka build',
      'fuyuka build stella sora',
      'stella sora build',
      'stella sora builds',
      'stella sora team build',
      'stella sora character build',
      'stella sora shia team',
      'shia team stella sora',
      // Character names (from GSC)
      'stella sora shia',
      'stella sora fuyuka',
      'stella sora chitose',
      'stella sora nazuka',
      'stella sora nazuna',
      'stella sora laru',
      'snowish laru',
      'stella sora snowish laru',
      'stella sora freesia',
      'stella sora mistique',
      'stella sora minova',
      'stella sora nanoha',
      'stella sora gerie',
      'stella sora coronis',
      'stella sora chixia',
      'stella sora flora',
      'stella sora ann',
      'stella sora cosette',
      'stella sora kasimira',
      'stella sora teresa',
      'stella sora tilia',
      'stella sora ridge',
      'stella sora jinglin',
      'stella sora shimiao',
      // Banner keywords
      'stella sora banners',
      'stella sora banner',
      'stella sora banner schedule',
      'stella sora banner history',
      'stella sora banner list',
      'stella sora upcoming banners',
      'stella sora current banner',
      'stella sora limited banner',
      // Dating/Events keywords
      'stella sora dates special moments',
      'stella sora dating',
      'stella sora date choices',
      'stella sora date events',
      'stella sora gift guide',
      'stella sora gifts',
      // Game mechanics
      'stella sora derivative damage',
      'derivative damage stella sora',
      'stella sora derivative crit rate',
      'stella sora minion damage',
      'stella sora mark damage',
      'stella sora charge efficiency',
      'stella sora disc',
      'stella sora discs',
      'stella sora disc guide',
      'stella sora daily reset time',
      'stella sora reset time',
      'stella sora maintenance countdown',
      // Shop events
      'stella sora shop events',
      'stella sora beyond the dream',
      'stella sora chapter 4 all to the end',
      'clear main story chapter 4 all to the end',
      // General
      'stella sora characters',
      'stella sora guide',
      'stella sora tips',
      'stella sora strategies',
      'stella sora all characters',
      'stella sora character list',
      'stella sora events',
      'stella sora event',
      'stella sora teams',
      'stella sora team',
      'fantasy rpg gacha',
      'mobile rpg',
      'gacha game',
      'character guides',
      'game wiki',
      'RPG',
      'best characters',
      'character builds',
      'meta builds',
      'beginner guide',
    ] as const,
    themeColor: stellaSora.themeColor,
    description: `Complete guide and wiki for ${stellaSora.name} - Fantasy RPG exploring the Nova Continent with Trekker collection and top-down action gameplay`,
    genres: ['Fantasy RPG', 'Gacha', 'Adventure'] as const,
    platform: 'Mobile',
  },
  [bustyBurst.id]: {
    gameName: bustyBurst.name,
    keywords: [
      // Core game names and variations (from GSC)
      bustyBurst.name,
      'busty burst fantasy',
      'busty fantasy burst',
      'busty burst',
      'busty fantasy',
      'busty burst fantasy',
      'bust fantasy burst',
      'busty fantasy burts',
      'busty fantasy bust',
      'funbag fantasy burst',
      'breast fantasy burst',
      '巨乳ファンタジーバースト',
      // Kyonyuu variations (high search volume)
      'kyonyu burst',
      'kyonyuu burst',
      'kyonyuu fantasy burst',
      'kyonyu fantasy burst',
      'kyonyuu fantasy',
      'kyonyuu fantasy burst wiki',
      'kyonyuu fantasy burst tier list',
      'kyonyuu fantasy burst guide',
      'kyonyuu fantasy burst characters',
      'kyonyuu fantasy burst download',
      'kyonyuu fantasy burst game',
      'kyonyu burst wiki',
      // Tier list keywords (89 clicks - your #4 performer)
      'busty fantasy burst tier list',
      'busty fantasy tier list',
      'busty burst fantasy tier list',
      'busty fantasy burst tier',
      'busty fantasy burst tierlist',
      'kyonyuu fantasy tier list',
      'paladin tier list',
      'best paladins',
      // Wiki and guide keywords
      'busty fantasy burst wiki',
      'busty burst fantasy wiki',
      'busty fantasy burst guide',
      'busty burst fantasy guide',
      'kyonyu burst guide',
      'busty fantasy burst gameplay',
      // Code keywords
      'busty fantasy burst codes',
      'busty fantasy burst code',
      'busty fantasy burst serial code',
      // Download/platform keywords
      'busty fantasy burst download',
      'busty fantasy burst apk',
      'busty fantasy burst pc',
      'busty fantasy burst mod apk',
      'busty fantasy burst mod',
      'busty fantasy burst ios',
      'busty fantasy burst reroll',
      'busty fantasy burst discord',
      // Game mechanics
      'gacha game',
      'story-driven rpg',
      'paladin summoning',
      'lord system',
      'duel combat',
      'rufus story',
      'kingdom of vern',
      'otherworldly paladins',
      'fantasy rpg',
      'character collection',
      'anime game',
      'gacha',
      'paladin database',
      'summoning guide',
      'character builds',
      'team composition',
      'character guide',
      'game wiki',
      'RPG',
      'beginner guide',
      'paladin builds',
      'busty day',
    ] as const,
    themeColor: bustyBurst.themeColor,
    description: `Complete guide and wiki for ${bustyBurst.name} - Fantasy RPG featuring Rufus's journey to summon otherworldly paladins and save his lordship through strategic duels`,
    genres: ['RPG', 'Gacha', 'Fantasy'] as const,
    platform: 'Mobile',
  },
  [taimaninSquad.id]: {
    gameName: taimaninSquad.name,
    keywords: [
      taimaninSquad.name,
      'taimanin squad',
      'taimanin',
      'action taimanin',
      'taimanin rpg',
      'collecting rpg',
      'character collection',
      'ninja game',
      'taimanin franchise',
      'igawa asagi',
      'taimanin squad wiki',
      'taimanin squad guide',
      'taimanin squad characters',
      'gacha game',
      'mobile rpg',
      'action rpg',
      'ninja gacha',
      'taimanin squad pre-registration',
      'taimanin squad download',
      'taimanin squad android',
      'taimanin squad ios',
      'taimanin squad pc',
      'summon tickets',
      'premium summon',
      'taimanin stones',
      'exclusive weapons',
      'character builds',
      'tier list',
      'best characters',
      'beginner guide',
      'game wiki',
      'RPG',
    ] as const,
    themeColor: taimaninSquad.themeColor,
    description: `Complete guide and wiki for ${taimaninSquad.name} - Collecting RPG featuring legendary Taimanin characters with character guides, tier lists, and game strategies`,
    genres: ['Collecting RPG', 'Gacha', 'Action'] as const,
    platform: 'Mobile, PC',
  },
  [starSavior.id]: {
    gameName: starSavior.name,
    keywords: [
      starSavior.name,
      'star savior',
      'studio bside',
      'turn-based rpg',
      'savior characters',
      'nova burst',
      'limit break',
      'star grade',
      'star savior wiki',
      'star savior guide',
      'star savior characters',
      'star savior tier list',
      'gacha game',
      'mobile rpg',
      'character database',
      'character builds',
      'team composition',
      'character guide',
      'game wiki',
      'RPG',
      'beginner guide',
    ] as const,
    themeColor: starSavior.themeColor,
    description: 'Complete guide and wiki for Star Savior by StudioBside - Turn-based RPG featuring 43 unique Saviors with Nova Burst abilities, Limit Break progression, and team building strategies',
    genres: ['Turn-Based RPG', 'Gacha', 'Strategy'] as const,
    platform: 'Mobile, PC',
  },
  [lastOriginGlobal.id]: {
    gameName: lastOriginGlobal.name,
    keywords: [
      // Core game names and variations
      lastOriginGlobal.name,
      'Last Origin',
      'last origin',
      'lastorigin',
      'last origin global',
      'last origin r+',
      'last origin R+',
      'Last Origin R+',
      'last origin english',
      'last origin global release',
      '라스트 오리진',
      'lastorigin global',
      // Bioroid keywords
      'bioroid',
      'bioroids',
      'last origin bioroid',
      'last origin characters',
      'last origin units',
      // Wiki and guide keywords
      'last origin wiki',
      'last origin guide',
      'last origin database',
      'last origin global wiki',
      'last origin global guide',
      'last origin beginner guide',
      // Combat keywords
      'last origin combat',
      'last origin grid',
      'last origin turn based',
      'last origin team building',
      'last origin squad',
      'last origin formation',
      'last origin team composition',
      'last origin synergy',
      // Unit type keywords
      'last origin light armor',
      'last origin air type',
      'last origin heavy armor',
      'last origin roles',
      'last origin attacker',
      'last origin defender',
      'last origin support',
      // General gacha keywords
      'gacha game',
      'strategy rpg',
      'turn-based strategy',
      'tactical rpg',
      'mobile rpg',
      'character guides',
      'game wiki',
      'RPG',
      'squad building',
      'team builder',
      'VFUN',
      'post-apocalyptic rpg',
      'last origin download',
      'last origin pre-registration',
    ] as const,
    themeColor: lastOriginGlobal.themeColor,
    description: `Complete guide and wiki for ${lastOriginGlobal.name} - Post-apocalyptic turn-based strategy RPG with grid-based tactical combat, Bioroid squad building, and deep team synergy mechanics`,
    genres: ['Turn-Based Strategy RPG', 'Gacha', 'Tactical RPG'] as const,
    platform: 'Mobile',
  },
  [makeDrama.id]: {
    gameName: makeDrama.name,
    keywords: [
      makeDrama.name,
      'make drama',
      'make drama mad',
      'MAD game',
      'makedrama',
      'wemade connect',
      'mobile action defense',
      'action defense rpg',
      'make drama characters',
      'make drama wiki',
      'make drama guide',
      'make drama database',
      'make drama pre registration',
      'freya make drama',
      'masha make drama',
      'charlotte make drama',
      'elysia make drama',
      'humanitas',
      'vermont',
      'sagunjwa',
      'gacha game',
      'mobile rpg',
      'character database',
      'gacha strategy',
      'RPG',
      'beginner guide',
      'collection rpg',
      'korean rpg',
      'wemade',
    ] as const,
    themeColor: makeDrama.themeColor,
    description: `Complete guide and wiki for Make Drama: M.A.D by Wemade Connect - Mobile Action Defense RPG featuring unique characters across 4 factions with strategic combat`,
    genres: ['Action Defense RPG', 'Gacha', 'Strategy'] as const,
    platform: 'Mobile',
  },
  [desireImmortalRealm.id]: {
    gameName: desireImmortalRealm.name,
    keywords: [
      desireImmortalRealm.name,
      'desire immortal realm',
      'desire immortal realm wiki',
      'desire immortal realm guide',
      'desire immortal realm characters',
      'desire immortal realm database',
      '欲界仙途',
      '欲界仙途 攻略',
      '欲界仙途 wiki',
      'yu jie xian tu',
      'yujie xiantu',
      // Character pinyin names (high-intent)
      'sun shangxiang',
      'nie xiaoqian',
      'hua mulan',
      'diaochan',
      'xi shi',
      "chang'e",
      'wang zhaojun',
      'yang yuhuan',
      'cai wenji',
      'daji',
      // Game-type keywords
      'xianxia gacha',
      'xianxia rpg',
      'cultivation rpg',
      'chinese gacha game',
      'chinese rpg',
      'tower defense gacha',
      // Generic
      'gacha game',
      'character database',
      'character stats',
      'character skills',
      'gacha strategy',
      'mobile rpg',
    ] as const,
    themeColor: desireImmortalRealm.themeColor,
    description: `Desire Immortal Realm (欲界仙途) wiki - Chinese xianxia cultivation gacha with 40 playable heroines reimagined from Chinese history and mythology. Full character database with verified stats, skills, and lore.`,
    genres: ['Xianxia RPG', 'Gacha', 'Strategy'] as const,
    platform: 'Mobile',
  },
  [rebellionGilgamesh.id]: {
    gameName: rebellionGilgamesh.name,
    keywords: [
      rebellionGilgamesh.name,
      'rebellion gilgamesh',
      'rebellion gilgamesh wiki',
      'rebellion gilgamesh guide',
      'rebellion gilgamesh characters',
      'rebellion gilgamesh database',
      'rebellion gilgamesh equipment',
      'rebellion gilgamesh buff debuff',
      'ルーレット契約',
      'ルーレット契約 攻略',
      'ルーレット契約 wiki',
      'rebgil',
      'harem rpg',
      'management rpg',
      'dmm rpg',
      'gacha game',
      'mobile rpg',
      'character database',
      'RPG',
      'beginner guide',
    ] as const,
    themeColor: rebellionGilgamesh.themeColor,
    description: `Complete guide and wiki for ${rebellionGilgamesh.name} (ルーレット契約) - Harem management RPG with character database, equipment guides, and buff/debuff references`,
    genres: ['Harem Management RPG', 'Gacha', 'Strategy'] as const,
    platform: 'Mobile, PC',
  },
  [majo.id]: {
    gameName: majo.name,
    keywords: [
      majo.name,
      'majo witches night',
      'majo witches night wiki',
      'majo witches night guide',
      'majo witches night characters',
      'majo gacha',
      // zh-Hans/zh-Hant (title 魔女之夜 is shared by both scripts)
      '魔女之夜',
      '魔女之夜 攻略',
      '魔女之夜 wiki',
      '魔女之夜 角色',
      '魔女之夜',
      // Japanese (game ships ja; 魔女/攻略 are the ja search terms too)
      'MAJO 魔女',
      '魔女 ガチャ',
      'MAJO 攻略',
      // Korean
      'MAJO 마녀',
      '마녀 게임',
      'majo',
      // Character names (high-intent, en + native ja/ko/zh from game loc)
      'xuanji',
      '旋姬',
      'シェンジ',
      'xinzi',
      '辛子',
      'シンジ',
      'isabelle majo',
      '伊莎贝',
      'イザベラ',
      '이사벨',
      'huarui',
      'alice majo witches night',
      // Game-type keywords
      'gacha',
      'witch gacha game',
      'gacha games',
      'real time rpg',
      // Generic
      'gacha game',
      'character database',
      'character skills',
      'gacha strategy',
      'mobile rpg',
    ] as const,
    themeColor: majo.themeColor,
    description: `MAJO: Witches Night (魔女之夜) wiki - Strategy gacha RPG. Contract with witches from parallel worlds. Full witch database with rarity, class, skills, gacha rates, and lore.`,
    genres: ['Strategy RPG', 'Gacha'] as const,
    platform: 'Mobile, PC',
    alternateName: ['魔女之夜', 'MAJO：魔女之夜'],
    inLanguage: 'en',
    availableLanguage: ['en', 'ja', 'ko', 'zh-Hans', 'zh-Hant'],
    playMode: 'SinglePlayer',
  },
  [agentX.id]: {
    gameName: agentX.name,
    keywords: [
      agentX.name,
      'agent x game',
      'agent x wiki',
      'agent x guide',
      'agent x characters',
      'agent x gacha',
      'agent x',
      // Character names (high-intent, from game localization)
      'fanny agent x',
      'ilya agent x',
      'claire agent x',
      'evelyn agent x',
      'raven agent x',
      // Game-type keywords
      'gacha',
      'spy gacha game',
      'gacha games',
      'turn based rpg',
      // Generic
      'gacha game',
      'character database',
      'gacha rates',
      'mobile rpg',
    ] as const,
    themeColor: agentX.themeColor,
    description: `Agent X wiki - Spy-agency gacha RPG. Command P.R.I.S.M.'s covert squad against The Fallen. Full agent database with rarity, element, role, stats, skills, gacha rates, and lore.`,
    genres: ['Spy RPG', 'Gacha'] as const,
    platform: 'Mobile, PC',
    playMode: 'SinglePlayer',
  },
  [geneSysAdam.id]: {
    gameName: geneSysAdam.name,
    keywords: [
      geneSysAdam.name,
      'gene-sys adam',
      'genesys adam',
      'gene sys adam',
      'gene-sys: adam',
      'gene-sys adam wiki',
      'gene-sys adam guide',
      'gene-sys adam characters',
      'gene-sys adam gacha',
      'gene-sys adam',
      '潔妮絲亞當',
      '基因素亚当',
      // Game-type keywords
      'gacha',
      'noir gacha game',
      'gacha games',
      'crime rpg',
      'sin city rpg',
      // Generic
      'gacha game',
      'character database',
      'gacha rates',
      'mobile rpg',
    ] as const,
    themeColor: geneSysAdam.themeColor,
    description: 'Gene-Sys: Adam wiki: Noir revenge RPG by Neversoft. Full character database with profiles, stats and skills, built from decrypted live client data.',
    genres: ['Dark Urban RPG', 'Gacha'] as const,
    platform: 'Mobile, PC',
    playMode: 'SinglePlayer',
  },
  [muvLuvGirlsGarden.id]: {
    gameName: muvLuvGirlsGarden.name,
    keywords: [
      muvLuvGirlsGarden.name,
      'muv-luv girls garden',
      'muvluv girls garden',
      'girls garden',
      'mabugaru',
      'mabu garu',
      'マブガル',
      'マブラヴ ガールズガーデン',
      'マブラヴガールズガーデン',
      'muv-luv girls garden wiki',
      'muv-luv girls garden guide',
      'muv-luv girls garden characters',
      'muv-luv girls garden database',
      'マブガル 攻略',
      'マブガル wiki',
      'マブガル キャラ',
      'マブラヴ ガールズガーデン 攻略',
      // Banner keywords
      'muv-luv girls garden banner',
      'muv-luv girls garden banner list',
      'muv-luv girls garden banner history',
      'muv-luv girls garden gacha schedule',
      'マブガル ガチャ',
      'マブガル スケジュール',
      // Info keywords
      'muv-luv girls garden teams',
      'muv-luv girls garden wiki characters',
      'muv-luv girls garden release date',
      'muv-luv girls garden dmm',
      'muv-luv girls garden steam',
      'muv-luv girls garden english',
      'muv-luv girls garden global',
      'マブガル チーム',
      'マブガル リリース',
      // Character names (high-intent)
      'meiya muv-luv girls garden',
      'sumika muv-luv girls garden',
      'yui takamura',
      'meru momozono',
      // Game-type keywords
      'idle rpg',
      'dmm games',
      'dmm gacha',
      'muv-luv mobile game',
      'muv-luv spinoff',
      'anime idle game',
      // Generic
      'gacha game',
      'character database',
      'gacha strategy',
      'mobile rpg',
    ] as const,
    themeColor: muvLuvGirlsGarden.themeColor,
    description: `Muv-Luv Girls Garden (マブラヴ ガールズガーデン) wiki - full-auto idle RPG set at the Zar'tum academy city. Every student and Style Card of the worldwide Steam version with official English names, stats and skills, plus the Japan server roster, banner history, teams and profiles.`,
    genres: ['Idle RPG', 'Gacha', 'School'] as const,
    platform: 'Mobile, PC',
    alternateName: ['マブラヴ ガールズガーデン', 'マブガル'],
    inLanguage: 'ja',
    availableLanguage: ['ja', 'en', 'zh-Hans', 'zh-Hant'],
    playMode: 'SinglePlayer',
  },
  [brownDust2.id]: {
    gameName: brownDust2.name,
    keywords: [
      brownDust2.name,
      'brown dust 2',
      'browndust2',
      'brown dust ii',
      '브라운더스트2',
      'ブラウンダスト2',
      '棕色塵埃2',
      'brown dust 2 wiki',
      'brown dust 2 guide',
      'brown dust 2 characters',
      'brown dust 2 database',
      'brown dust 2 costumes',
      'brown dust 2 tier list',
      '브라운더스트2 공략',
      '브라운더스트2 캐릭터',
      'ブラウンダスト2 攻略',
      'ブラウンダスト2 キャラ',
    ] as const,
    themeColor: brownDust2.themeColor,
    description: 'Brown Dust 2 wiki: turn-based RPG by Gamfs and Neowiz. Full character database with costumes, elements, voice actors and skills, built from decrypted local client data.',
    genres: ['Turn-Based RPG', 'Gacha'] as const,
    platform: 'Mobile, PC',
    alternateName: ['브라운더스트2', 'ブラウンダスト2', 'BrownDust II'],
    inLanguage: 'en',
    availableLanguage: ['en', 'ja', 'ko', 'zh-Hans', 'zh-Hant'],
    playMode: 'SinglePlayer',
  },
  [twinkleStarKnightsX.id]: {
    gameName: twinkleStarKnightsX.name,
    keywords: [
      twinkleStarKnightsX.name,
      'twinkle star knights x',
      'twinkle star knights',
      'tskx game',
      'twinkle star knights x wiki',
      'twinkle star knights x guide',
      'twinkle star knights x characters',
      'twinkle star knights x database',
      'twinkle star knights x pre registration',
      'twinkle star knights x preregistration',
      'erolabs twinkle star knights',
      // Character names (revealed on the official pre-registration page)
      'venus kujo',
      'ana twinkle star knights',
      'matoi yomino',
      'sasha kanade',
      'fiona hoshimi',
      // Game-type keywords
      'r18 gacha game',
      'erolabs rpg',
      'gacha game',
      'mobile rpg',
      'character database',
    ] as const,
    themeColor: twinkleStarKnightsX.themeColor,
    description: 'Twinkle Star Knights X wiki: R18 RPG coming to EROLABS. Revealed character profiles, story, pre-registration rewards and referral event info, ready for launch.',
    genres: ['RPG', 'Gacha'] as const,
    platform: 'Mobile',
    playMode: 'SinglePlayer',
  },
  [starLusts.id]: {
    gameName: starLusts.name,
    keywords: [
      starLusts.name,
      'star lusts',
      'starlusts',
      'star lusts game',
      'star lusts pinkcore',
      'pinkcore star lusts',
      'star lusts wiki',
      'star lusts guide',
      'star lusts characters',
      'star lusts database',
      'star lusts tier list',
      'erolabs star lusts',
      'star lusts mia',
      'star lusts gacha',
      'r18 shooter gacha game',
      'bullet hell gacha game',
    ] as const,
    themeColor: starLusts.themeColor,
    description: 'Star Lusts wiki: R18 bullet hell shoot em up RPG by PINKCORE on EROLABS. Full character database with stats, skills, profiles and voice actors, built from extracted game data.',
    genres: ['Shoot em Up', 'Bullet Hell', 'Gacha'] as const,
    platform: 'Mobile, PC, Browser',
    alternateName: ['StarLusts', 'スターラスト'],
    inLanguage: 'en',
    availableLanguage: ['en'],
    playMode: 'SinglePlayer',
  },
  [edensRitterGrenze.id]: {
    gameName: edensRitterGrenze.name,
    keywords: [
      edensRitterGrenze.name,
      'edens ritter grenze',
      'eden ritter grenze',
      "eden's ritter",
      'edens ritter',
      'エデンズリッターグレンツェ',
      'エデンズリッター',
      'edens ritter grenze english',
      'edens ritter grenze translation',
      'edens ritter grenze english patch',
      'dmm english translation',
      'how to play dmm games in english',
      'how to play dmm games outside japan',
      'dmm games vpn',
      'dmm game player english',
    ] as const,
    themeColor: edensRitterGrenze.themeColor,
    description: "Eden's Ritter Grenze English guide: play the DMM dark fantasy RPG outside Japan with a VPN and install the unofficial English fan translation of menus, profiles, items, skills and quests.",
    genres: ['Dark Fantasy', 'RPG', 'Gacha'] as const,
    platform: 'PC',
    alternateName: ['ERGE', 'エデンズリッターグレンツェ'],
    inLanguage: 'en',
    availableLanguage: ['en'],
    playMode: 'SinglePlayer',
  },
} as const;

/**
 * Generate game-specific keywords string for meta tags
 * @param gameKey - The game identifier (e.g., 'zone-nova', 'silver-and-blood', 'horizon-walker')
 * @param additionalKeywords - Optional additional keywords to include
 * @returns Comma-separated keywords string, empty string if game not found
 */
export function generateGameKeywords(
  gameKey: string,
  additionalKeywords: readonly string[] = []
): string {
  const gameConfig = GAME_SEO_CONFIG[gameKey];
  if (!gameConfig) {
    // Game configuration not found
    return '';
  }

  return [...gameConfig.keywords, ...OPEN_SOURCE_KEYWORDS, ...additionalKeywords].join(', ');
}

/**
 * Generate structured data for games following Schema.org VideoGame specification
 * @param gameKey - The game identifier
 * @param customDescription - Optional custom description, falls back to game config description
 * @returns Structured data object or null if game not found
 */
export function generateGameStructuredData(
  gameKey: string,
  customDescription?: string | null,
  canonicalUrl?: string | null
): StructuredDataGame | null {
  const gameConfig = GAME_SEO_CONFIG[gameKey];
  if (!gameConfig) {
    // Game configuration not found
    return null;
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'VideoGame',
    name: gameConfig.gameName,
    description: customDescription || gameConfig.description,
    genre: gameConfig.genres,
    platform: gameConfig.platform,
    ...(canonicalUrl ? { url: canonicalUrl } : {}),
    ...(gameConfig.alternateName ? { alternateName: gameConfig.alternateName } : {}),
    ...(gameConfig.inLanguage ? { inLanguage: gameConfig.inLanguage } : {}),
    ...(gameConfig.availableLanguage
      ? { availableLanguage: gameConfig.availableLanguage }
      : {}),
    ...(gameConfig.playMode ? { playMode: gameConfig.playMode } : {}),
    publisher: {
      '@type': 'Organization',
      name: GLOBAL_SEO.siteName,
      sameAs: [
        GLOBAL_SEO.social.github,
        GLOBAL_SEO.social.x,
        GLOBAL_SEO.social.discord,
      ].filter((s): s is string => Boolean(s)),
      additionalType: 'https://schema.org/OpenSourceProject',
    },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
  } as const;
}

/**
 * Generate character structured data following Schema.org VideoGameCharacter specification
 * @param gameKey - The game identifier
 * @param character - Character data object
 * @returns Character structured data object or null if game not found
 */
export function generateCharacterStructuredData(
  gameKey: string,
  character: {
    readonly name: string;
    readonly description?: string;
    readonly image?: string;
    readonly rarity?: string;
    readonly class?: string;
    readonly role?: string;
    readonly faction?: string;
  }
): StructuredDataCharacter | null {
  const gameConfig = GAME_SEO_CONFIG[gameKey];
  if (!gameConfig) {
    // Game configuration not found
    return null;
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'VideoGameCharacter',
    name: character.name,
    description:
      character.description || `${character.name} character guide for ${gameConfig.gameName}`,
    image: character.image,
    isPartOf: {
      '@type': 'VideoGame',
      name: gameConfig.gameName,
    },
    additionalProperty: [
      {
        '@type': 'PropertyValue',
        name: 'Rarity',
        value: character.rarity || 'Unknown',
      },
      {
        '@type': 'PropertyValue',
        name: 'Class',
        value: character.class || character.role || 'Unknown',
      },
      {
        '@type': 'PropertyValue',
        name: 'Faction',
        value: character.faction || 'Unknown',
      },
    ] as const,
  } as const;
}

/**
 * Generate SEO-optimized page titles with consistent formatting
 * @param gameKey - The game identifier
 * @param pageType - Type of page (game, character, guide, etc.)
 * @param specificData - Page-specific data for title generation
 * @returns Formatted title string
 */
export function generateTitle(
  gameKey: string,
  pageType: 'game' | 'character' | 'characters' | 'guide' | 'tier_list' | 'update',
  specificData: { readonly name?: string; readonly title?: string } = {}
): string {
  const gameConfig = GAME_SEO_CONFIG[gameKey];
  if (!gameConfig) {
    // Game configuration not found
    return GLOBAL_SEO.siteName;
  }

  const titleTemplates: Record<typeof pageType, string> = {
    game: `${gameConfig.gameName} - ${GLOBAL_SEO.siteName}`,
    character: `${specificData.name} - ${gameConfig.gameName} Character Guide | ${GLOBAL_SEO.siteName}`,
    characters: `${gameConfig.gameName} Characters - Complete Guide | ${GLOBAL_SEO.siteName}`,
    guide: `${specificData.title} - ${gameConfig.gameName} Guide | ${GLOBAL_SEO.siteName}`,
    tier_list: `${gameConfig.gameName} Tier List - Best Characters | ${GLOBAL_SEO.siteName}`,
    update: `${specificData.title} - ${gameConfig.gameName} Update | ${GLOBAL_SEO.siteName}`,
  } as const;

  return titleTemplates[pageType];
}

/**
 * Generate SEO-optimized meta descriptions
 * @param gameKey - The game identifier
 * @param pageType - Type of page
 * @param specificData - Page-specific data for description generation
 * @returns Formatted description string
 */
export function generateDescription(
  gameKey: string,
  pageType: 'game' | 'character' | 'characters' | 'guide' | 'tier_list' | 'update',
  specificData: {
    readonly name?: string;
    readonly title?: string;
    readonly description?: string;
    readonly rarity?: string;
    readonly class?: string;
  } = {}
): string {
  const gameConfig = GAME_SEO_CONFIG[gameKey];
  if (!gameConfig) {
    // Game configuration not found
    return 'Game guide and wiki';
  }

  const descriptionTemplates: Record<typeof pageType, string> = {
    game: gameConfig.description,
    character: `Complete ${specificData.name} character guide for ${gameConfig.gameName}. ${specificData.rarity || ''} ${specificData.class || ''} with detailed stats, skills, builds, and team compositions.`,
    characters: `Complete character database for ${gameConfig.gameName}. Detailed guides, tier lists, builds, and stats for all playable characters.`,
    guide: `${specificData.description || ''} Complete guide for ${gameConfig.gameName} players.`,
    tier_list: `${gameConfig.gameName} tier list ranking the best characters. Updated rankings with detailed analysis and recommendations.`,
    update: `${specificData.description || ''} Latest ${gameConfig.gameName} update news and patch notes.`,
  } as const;

  return descriptionTemplates[pageType];
}

/**
 * Get game configuration safely with error handling
 * @param gameKey - The game identifier
 * @returns Game configuration or null if not found
 */
export function getGameConfig(gameKey: string): GameSEOConfig | null {
  const config = GAME_SEO_CONFIG[gameKey];
  if (!config) {
    // Game configuration not found
  }
  return config || null;
}

/**
 * Validate that all required SEO data is present
 * @param data - SEO data to validate
 * @returns Validation result with any missing fields
 */
export function validateSEOData(data: {
  title?: string;
  description?: string;
  keywords?: string[];
}): { isValid: boolean; missingFields: string[] } {
  const missingFields: string[] = [];

  if (!data.title || data.title.trim().length === 0) {
    missingFields.push('title');
  }

  if (!data.description || data.description.trim().length === 0) {
    missingFields.push('description');
  }

  if (!data.keywords || data.keywords.length === 0) {
    missingFields.push('keywords');
  }

  return {
    isValid: missingFields.length === 0,
    missingFields,
  };
}

// Additional structured data types for enhanced SEO
export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface HowToStep {
  name: string;
  text: string;
  image?: string;
}

export interface StructuredDataBreadcrumb {
  '@context': 'https://schema.org';
  '@type': 'BreadcrumbList';
  itemListElement: Array<{
    '@type': 'ListItem';
    position: number;
    name: string;
    item: string;
  }>;
}

export interface StructuredDataFAQ {
  '@context': 'https://schema.org';
  '@type': 'FAQPage';
  mainEntity: Array<{
    '@type': 'Question';
    name: string;
    acceptedAnswer: {
      '@type': 'Answer';
      text: string;
    };
  }>;
}

export interface StructuredDataHowTo {
  '@context': 'https://schema.org';
  '@type': 'HowTo';
  name: string;
  description: string;
  image?: string;
  step: Array<{
    '@type': 'HowToStep';
    name: string;
    text: string;
    image?: string;
  }>;
}

/**
 * Generate breadcrumb structured data for navigation hierarchy
 * @param breadcrumbs - Array of breadcrumb items with name and URL
 * @returns Breadcrumb structured data object
 */
export function generateBreadcrumbStructuredData(
  breadcrumbs: BreadcrumbItem[]
): StructuredDataBreadcrumb {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: crumb.url,
    })),
  };
}

/**
 * Generate FAQ structured data for question-answer content
 * @param faqs - Array of FAQ items with questions and answers
 * @returns FAQ structured data object
 */
export function generateFAQStructuredData(faqs: FAQItem[]): StructuredDataFAQ {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

/**
 * Generate breadcrumb data for character pages
 * @param gameKey - The game identifier
 * @param gameName - The game display name
 * @param characterName - The character name
 * @returns Array of breadcrumb items
 */
export function generateCharacterBreadcrumbs(
  gameKey: string,
  gameName: string,
  characterName: string
): BreadcrumbItem[] {
  return [
    { name: 'Home', url: 'https://gachawiki.info/' },
    { name: gameName, url: `https://gachawiki.info/guides/${gameKey}/` },
    { name: 'Characters', url: `https://gachawiki.info/guides/${gameKey}/characters/` },
    {
      name: characterName,
      url: `https://gachawiki.info/guides/${gameKey}/characters/${characterName.toLowerCase().replace(/\s+/g, '-')}/`,
    },
  ];
}

/**
 * Generate FAQ data for character pages
 * @param characterName - The character name
 * @param gameName - The game name
 * @param characterData - Character-specific data
 * @returns Array of FAQ items
 */
export function generateCharacterFAQs(
  characterName: string,
  gameName: string,
  characterData?: any
): FAQItem[] {
  return [
    {
      question: `What is the best build for ${characterName} in ${gameName}?`,
      answer: `The optimal build for ${characterName} focuses on ${characterData?.class || 'their'} strengths with recommended memory cards, proper node tree upgrades, and ideal team compositions.`,
    },
    {
      question: `How do I get ${characterName} in ${gameName}?`,
      answer: `${characterName} can be obtained through the standard banner with ${characterData?.rarity || 'base'} rarity rates. Special events may feature increased drop rates.`,
    },
    {
      question: `What are ${characterName}'s skills and abilities?`,
      answer: `${characterName} has unique skills including normal attacks, auto skills, ultimate abilities, and passives that make them effective in ${characterData?.role || 'combat'} situations.`,
    },
  ];
}

// Types are already exported above with their definitions
