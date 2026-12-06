// Helpers for the Build section of a Zone Nova character (character page and build page): the
// memory cards of a build with the wiki's own data for them, one spelling per stat label
// (build files mix "Crit DMG%", "Crit Damage", "CRIT Rate%", ...) and the set combinations of
// a build with the bonuses each one uses.
import { ZONE_NOVA_MEMORIES } from './memories.js';
import { RUNE_SETS } from './runes.js';

// Card name -> memory page path, for cards whose page slug differs from their name
// (legacy slugs, retyped names). Every other card resolves through memories.js.
export const MEMORY_CARD_URLS = {
  // Character-specific memory cards
  'The Beauty of Heijing Castle': '/guides/zone-nova/memories/the-beauty-of-heijing-castle/',
  'A Smile That Topples Cities': '/guides/zone-nova/memories/gaiacard/',
  'Solitary Realm': '/guides/zone-nova/memories/solitary-realm/',
  'Strange Gaze Full of Desire': '/guides/zone-nova/memories/strange-gaze-full-of-desire/',
  'Frost Dominion': '/guides/zone-nova/memories/frost-dominion/',
  'Embarrassing Pattern': '/guides/zone-nova/memories/embarrassing-pattern/',
  'Her Trainer': '/guides/zone-nova/memories/her-trainer/',
  'Wrong Appearance Timing': '/guides/zone-nova/memories/wrong-time-of-appearance/',
  'The Loneliest Moment': '/guides/zone-nova/memories/the-loneliest-moment/',
  'Absolutely Perfect Arms': '/guides/zone-nova/memories/absolutely-perfect-arms/',
  'Night Assault Suspect': '/guides/zone-nova/memories/night-assault-suspect/',
  "Slave's Original Wish": '/guides/zone-nova/memories/slaves-original-wish/',
  'Cute Little Thing': '/guides/zone-nova/memories/cute-little-thing/',
  'Battlefield Flower': '/guides/zone-nova/memories/battlefield-flower/',
  'Deceptive Ultimate Temptation': '/guides/zone-nova/memories/deceptive-ultimate-temptation/',
  'True Order (真正的秩序)': '/guides/zone-nova/memories/true-order/',
  'Shared Bath Time': '/guides/zone-nova/memories/shared-bath-time/',
  'Simple Birdcage': '/guides/zone-nova/memories/simple-birdcage/',
  'In the Cafe, Sneaking a Bite': '/guides/zone-nova/memories/in-the-cafe-sneaking-a-bite/',
  'King of Lust': '/guides/zone-nova/memories/king-of-lust/',
  'Nutrition Studies': '/guides/zone-nova/memories/nutrition-studies/',
  'Secret Garden': '/guides/zone-nova/memories/secret-garden/',

  'Hera Memory': '/guides/zone-nova/memories/black-face-ugly-person/',
  'Secret Room Reality': '/guides/zone-nova/memories/secret-room-reality/',

  // Alternative memory cards
  'Lancelot-HerTrainer': '/guides/zone-nova/memories/her-trainer/',
  'Sister Penny Trying on New Clothes':
    '/guides/zone-nova/memories/sister-penny-trying-on-new-clothes/',
  'Sleep Treasure': '/guides/zone-nova/memories/sleep-treasure/',
  Mordred: '/guides/zone-nova/memories/behind-the-regret/',
  'Heroes, Never Stop': '/guides/zone-nova/memories/heroes-never-stop/',
  'Behind the Regret': '/guides/zone-nova/memories/behind-the-regret/',
  'Swimsuit Sovereign Who Makes Hearts Flutter':
    '/guides/zone-nova/memories/swimsuit-who-makes-hearts-flutter/',
  'Morning Sunlight': '/guides/zone-nova/memories/morning-sunlight/',
  'During Military Academy Training':
    '/guides/zone-nova/memories/during-military-academy-training/',

  // Artemis memory cards
  'Halloween Candy': '/guides/zone-nova/memories/halloween-candy/',
  'The World Seems to Have Stopped': '/guides/zone-nova/memories/the-world-seems-to-have-stopped/',

  // Freye memory cards
  'Lamplight Study': '/guides/zone-nova/memories/lamplight-study/',
  'Sleepy Tank': '/guides/zone-nova/memories/sleepy-guardian/',

  // Ibaraki-doji memory cards
  'A Perfect Makeup Look?': '/guides/zone-nova/memories/a-perfect-makeup-look/',

  // Sigurd memory cards
  'I am your Christmas present.': '/guides/zone-nova/memories/i-am-your-christmas-present/',
  'Lonely Dark Deep Night': '/guides/zone-nova/memories/lonely-dark-deep-night/',

  // Jorogumo memory cards
  'Beautiful Moon': '/guides/zone-nova/memories/beautiful-moon/',
  'The Most Real Her': '/guides/zone-nova/memories/the-most-real-her/',
  'Midnight Work': '/guides/zone-nova/memories/reorganizing-revolution/',

  // Shuten-doji memory cards
  'Unreserved Love': '/guides/zone-nova/memories/unreserved-love/',
  'Revolutionary Restructuring': '/guides/zone-nova/memories/revolutionary-restructuring/',

  // Pride-Lucifer memory cards
  'Pride or Tsundere?': '/guides/zone-nova/memories/pride-or-tsundere/',

  // Wrath-Samael memory cards
  'Suffocating Grace': '/guides/zone-nova/memories/suffocating-grace/',

  // Hiyori memory cards
  "The maid's bath": '/guides/zone-nova/memories/the-maids-bath/',
  'Night of Bloody Storm': '/guides/zone-nova/memories/night-of-bloody-storm/',

  // Sharin memory cards
  'Bath Time': '/guides/zone-nova/memories/bath-time/',

  // Jill memory cards
  'Gentle Morning Command': '/guides/zone-nova/memories/gentle-morning-command/',
};

const memoriesByName = new Map(ZONE_NOVA_MEMORIES.map(card => [card.name.trim().toLowerCase(), card]));
const memoriesByUrl = new Map(ZONE_NOVA_MEMORIES.map(card => [card.detailUrl, card]));

// A memory card named by a build, with the wiki's own data for it: its picture and its effect
// at awakening level 5 (the level the card's own page opens on), one entry per paragraph. A
// card the wiki does not know gets no picture and no effect.
export function describeMemoryCard(name) {
  const key = String(name || '').trim();
  const mapped = MEMORY_CARD_URLS[key];
  const card = (mapped && memoriesByUrl.get(mapped)) || memoriesByName.get(key.toLowerCase()) || null;
  const levels = Array.isArray(card?.effects) ? card.effects : [];
  const description = levels.length
    ? String(levels[levels.length - 1] ?? '').split('\n').map(line => line.trim()).filter(Boolean)
    : [];
  return {
    name: key,
    image: card?.image || null,
    description,
  };
}

const lookupRuneSet = (key) =>
  RUNE_SETS[key] || RUNE_SETS[String(key ?? '').replace(/\.(webp|jpg|png)$/i, '')] || null;

// Build files carry their own copies of the bonus text as "4-piece: ..."; current game text
// lives in runes.js and wins whenever the set is known there.
const stripPiecePrefix = (text) => String(text ?? '').replace(/^\d-piece:\s*/i, '').trim();

// One line per bonus the combination uses: both bonuses of a 4-piece set, one of a 2-piece set.
function describeSet(key, pieces, embedded = {}) {
  const set = lookupRuneSet(key);
  const twoPiece = set?.twoPiece || stripPiecePrefix(embedded.twoPiece);
  const fourPiece = set?.fourPiece || stripPiecePrefix(embedded.fourPiece);
  return {
    icon: key,
    name: set?.name || String(key ?? '').replace(/\.(webp|jpg|png)$/i, '').replace(/-/g, ' '),
    pieces,
    bonuses: [
      twoPiece && `2-piece: ${twoPiece}`,
      pieces === '4-piece' && fourPiece && `4-piece: ${fourPiece}`,
    ].filter(Boolean),
  };
}

// A recommended or alternative set combination of a build (4-piece + 2-piece, or 2 + 2 + 2),
// each set with its own bonuses. Returns null for shapes we cannot read.
export function describeRuneCombo(runeSet) {
  if (!runeSet) return null;
  let sets;
  if (Array.isArray(runeSet.threeSets) && runeSet.threeSets.length >= 3) {
    sets = runeSet.threeSets.map((name) => describeSet(name, '2-piece'));
  } else if (runeSet.mainRune && runeSet.secondaryRune) {
    sets = [
      describeSet(runeSet.mainRune, '4-piece', {
        twoPiece: runeSet.mainRune2Piece,
        fourPiece: runeSet.mainRune4Piece,
      }),
      describeSet(runeSet.secondaryRune, '2-piece', { twoPiece: runeSet.secondaryRuneEffect }),
    ];
  } else if (runeSet.giants && runeSet.epsilon && runeSet.alpha) {
    sets = ['Giants', 'Epsilon', 'Alpha'].map((name) => describeSet(name, '2-piece'));
  } else if (runeSet.shatteredFoundation && runeSet.tide && runeSet.zahn) {
    sets = ['Shattered-Foundation', 'Tide', 'Zahn'].map((name) => describeSet(name, '2-piece'));
  } else {
    return null;
  }
  return { sets };
}

const compact = raw =>
  String(raw ?? '').toLowerCase().replace(/\(\s*%\s*\)/g, '%').replace(/\s+/g, '');

// HP, ATK and DEF without a % sign are flat values. A flat substat adds too little to be worth
// rolling for, so a build's flat entry is read as the % version of the same stat.
const FLAT_STAT = /^(atk|attack|hp|def|defense)(\(flat.*\))?$/;
const PERCENT_STAT = new Map([
  ['atk', 'ATK %'], ['attack', 'ATK %'], ['hp', 'HP %'], ['def', 'DEF %'], ['defense', 'DEF %'],
]);

const LABELS = new Map([
  ['critdmg%', 'Crit DMG %'], ['criticaldamage%', 'Crit DMG %'], ['critdamage%', 'Crit DMG %'],
  ['criticaldmg%', 'Crit DMG %'], ['crtdmg%', 'Crit DMG %'], ['crtdmg', 'Crit DMG %'],
  ['critdmg', 'Crit DMG %'], ['critdamage', 'Crit DMG %'], ['criticaldamage', 'Crit DMG %'],
  ['criticaldmg', 'Crit DMG %'],
  ['critrate%', 'Crit Rate %'], ['criticalrate%', 'Crit Rate %'], ['crtrate%', 'Crit Rate %'],
  ['critrate', 'Crit Rate %'], ['criticalrate', 'Crit Rate %'], ['crtrate', 'Crit Rate %'],
  ['atk%', 'ATK %'], ['attack%', 'ATK %'],
  ['hp%', 'HP %'],
  ['def%', 'DEF %'], ['defense%', 'DEF %'],
  ['penetration', 'Penetration'],
  ['healingeffectiveness%', 'Healing Effectiveness %'], ['healingeffectiveness', 'Healing Effectiveness %'],
  ['effectres', 'Effect RES'], ['effectresistance', 'Effect RES'],
]);
const ELEMENT_DAMAGE = /^(wind|fire|ice|chaos|holy)(attribute)?(damage|dmg)%?$/;

export function formatStatLabel(raw) {
  const key = compact(raw);
  const flat = FLAT_STAT.exec(key);
  if (flat) return PERCENT_STAT.get(flat[1]);
  if (LABELS.has(key)) return LABELS.get(key);
  const element = ELEMENT_DAMAGE.exec(key);
  if (element) {
    return `${element[1][0].toUpperCase()}${element[1].slice(1)} Attribute Damage %`;
  }
  return String(raw ?? '').replace(/\(\s*%\s*\)/g, '%').trim();
}

// Slot 1-3 main stats never change ("HP (Flat Value)"); slots 4-6 carry the recommendation,
// sometimes as "Attack (%) / HP (%)" meaning either is fine.
export function formatSlotStat(raw, isFixed) {
  if (isFixed) {
    const key = compact(raw);
    if (key.startsWith('hp(')) return 'HP (fixed)';
    if (key.startsWith('attack(') || key.startsWith('atk(')) return 'ATK (fixed)';
    if (key.startsWith('defense(') || key.startsWith('def(')) return 'DEF (fixed)';
    return String(raw ?? '').trim();
  }
  return String(raw ?? '')
    .split('/')
    .map(part => formatStatLabel(part))
    .join(' or ');
}

// Substats to roll for, best first: the build's main list, then its secondary list. Flat
// entries come back as the % stat (formatStatLabel), so a stat is never listed twice.
export function getSubstats(buildRunes) {
  const runes = buildRunes || {};
  const out = [];
  for (const raw of [...(runes.stats || []), ...(runes.additionalStats || [])]) {
    const label = formatStatLabel(raw);
    if (label && !out.includes(label)) out.push(label);
  }
  return out;
}
