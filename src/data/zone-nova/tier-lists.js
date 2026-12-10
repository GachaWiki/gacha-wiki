import { ZONE_NOVA_CHARACTERS } from './characters.js';

// Zone Nova Tier List Data
// Last Updated: March 2026
// Based on current meta and character performance
//
// ⚠️  REMINDER: When adding/moving characters in tier lists below,
//     remember to update ALL "lastUpdated" fields to today's date (YYYY-MM-DD)
//     Search for "lastUpdated:" and update each one manually

export const TIER_DEFINITIONS = {
  UR: {
    label: 'UR',
    description:
      'Beyond broken. They define the meta entirely and make everything else irrelevant.',
  },
  SSS: {
    label: 'SSS',
    description:
      'They are a team by themselves. They work everywhere and do not need any help. Just broken!',
  },
  SS: {
    label: 'SS',
    description: 'They do well alone but need a team to help them become broken.',
  },
  S: {
    label: 'S',
    description: 'Good enough alone, even better with a team.',
  },
  A: {
    label: 'A',
    description: 'Useless alone but good enough with a team.',
  },
  Situational: {
    label: 'Situational',
    description:
      'Some characters can have insane debuffs or potential, but everything else about them is bad.',
  },
};

export const TIER_ORDER = Object.keys(TIER_DEFINITIONS);
export const ROLE_ORDER = ['Healer', 'Supporter', 'Disruptor', 'Tank', 'DPS'];

// Duos that work well together (user-driven verdicts; extend as pairs land).
export const RECOMMENDED_PAIRS = [
  { title: 'Crit Damage Build', characters: ['Nephthys', 'Sharin'] },
  { title: 'Universally Good', characters: ['Tamamo-no-Mae', 'Medusa'] },
];

// Unit recommendations (categories of strong picks, not synergy duos; extend as verdicts land).
export const UNIT_RECOMMENDATIONS = [
  {
    title: 'AOE DPS',
    characters: ['Keller', 'Nephthys'],
    description:
      'These units are used everywhere now to clear event maps and raids. Good at AOE and single target. More units will be added.',
  },
  {
    title: 'Most Used Healers',
    characters: ['Medusa', 'Jill', 'Paimon'],
    description: 'the prime 3 healers for now. They become really core for any build.',
  },
  {
    title: 'PvP',
    characters: ['Suzuka Gozen'],
    description:
      'the only unit that removes beneficial buff stacks from targets (1 stack per skill hit, 2 after Awakening 2), which is really strong in PvP, and she deals quite good damage.',
  },
];

// Notes rendered inside specific class sections on the tier list (user-driven meta verdicts, red for attention).
export const CLASS_SECTION_NOTES = {
  Tank:
    'Tanks are less important right now. Healing has overtaken the tank role: supporters and disruptors can work as tank, buffer and healer at the same time, so you no longer need a dedicated tank. Monsters hit your DPS hard, so buffs, debuffs and heals keep the team alive. Bors is an example: a support acting as tank because her DEF stat is high, and the healer just keeps her alive.',
};
// Game class order (Tank=1 … Healer=7, matches character_data_info enum)
export const CLASS_ORDER = [
  'Tank',
  'Warrior',
  'Attacker',
  'Destroyer',
  'Supporter',
  'Disruptor',
  'Healer',
];

// Overall PvE Tier List - General content performance
export const PVE_TIER_LIST = {
  name: 'PvE Rankings by Class & Role',
  lastUpdated: '2026-12-10',
  description:
    'Class-based PvE rankings with role highlights for story, events, and general progression.',
  tiers: {
    UR: [{ name: 'Bors' }, { name: 'Medusa' }, { name: 'Mila' }, { name: 'Paimon' }],
    SSS: [
      { name: 'Sharin' },
      { name: 'Gluttony - Beelzebub' },
      { name: 'Freya' },
      { name: 'Hela' },
      { name: 'Jill' },
      { name: 'Keller' },
      { name: 'Lust - Asmodeus' },
      { name: 'Nina' },
      { name: 'Morgan Le Fay' },
      { name: 'Odin' },
      { name: 'Tamamo-no-Mae' },
      { name: 'Yuis' },
      { name: 'Pride-Lucifer' },
      { name: 'Frigga' },
      { name: 'Veronica' },
      { name: 'Set' },
      { name: 'Nephthys' },
      { name: 'Brynhild' },
      { name: 'Suzuka Gozen' },
    ],
    SS: [
      { name: 'Gaia' },
      { name: 'Athena' },
      { name: 'Chiya' },
      { name: 'Apollo' },
      { name: 'Leviathan' },
      { name: 'Naiya' },
      { name: 'Hera' },
      { name: 'Jeanne D Arc' },
      { name: 'Lily' },
      { name: 'Apep' },
      { name: 'Sigurd' },
      { name: 'Jorogumo' },
      { name: 'Shuten-doji' },
      { name: 'Ibaraki-doji' },
      { name: 'Hiyori' },
      { name: 'Erika' },
      { name: 'Poseidon' },
      { name: 'Bedivere' },
      { name: 'Fenrir' },
      { name: 'Ootakemaru' },
      { name: 'Nahema' },
      { name: 'Thor' },
      { name: 'Wrath-Samael' },
      { name: 'Yua' },
    ],
    S: [
      { name: 'Zashiki-warashi' },
      { name: 'Kela' },
      { name: 'Lancelot' },
      { name: 'Merlin' },
      { name: 'Cleopatra' },
      { name: 'Shanna' },
      { name: 'Arthur' },
      { name: 'Lyra' },
      { name: 'Horus' },
      { name: 'Lavinia' },
      { name: 'Mordred' },
      { name: 'Afrodite' },
      { name: 'Shu' },
      { name: 'Guinevere' },
      { name: 'Penny' },
    ],
    A: [
      { name: 'Tefnut' },
      { name: 'Greed Mammon' },
      { name: 'Anubis' },
      { name: 'Artemis' },
      { name: 'Snow Girl' },
      { name: 'Bastet' },
      { name: 'Rose' },
    ],
    Situational: [
      { name: 'Nini' },
      { name: 'Loki' },
      { name: 'Belphegar' },
    ],
  },
};

// PvP Arena Tier List
export const PVP_TIER_LIST = {
  name: 'PvP Rankings by Class & Role',
  lastUpdated: '2026-12-10',
  description: 'Class-based Arena PvP rankings with role highlights for competitive play.',
  tiers: {
    UR: [{ name: 'Pride-Lucifer' }, { name: 'Bors' }, { name: 'Medusa' }, { name: 'Mila' }, { name: 'Suzuka Gozen' }, { name: 'Paimon' }],
    SSS: [{ name: 'Sharin' }, { name: 'Gluttony - Beelzebub' }, { name: 'Keller' }, { name: 'Nina' }, { name: 'Morgan Le Fay' }, { name: 'Odin' }, { name: 'Tamamo-no-Mae' }, { name: 'Jill' }, { name: 'Jorogumo' }, { name: 'Apep' }, { name: 'Artemis' }, { name: 'Freya' }, { name: 'Hiyori' }, { name: 'Veronica' }, { name: 'Set' }, { name: 'Brynhild' }, { name: 'Fenrir' }, { name: 'Ootakemaru' }, { name: 'Yua' }],
    SS: [
      { name: 'Gaia' },
      { name: 'Frigga' },
      { name: 'Athena' },
      { name: 'Lust - Asmodeus' },
      { name: 'Jeanne D Arc' },
      { name: 'Apollo' },
      { name: 'Yuis' },
      { name: 'Cleopatra' },
      { name: 'Naiya' },
      { name: 'Chiya' },
      { name: 'Lyra' },
      { name: 'Hela' },
      { name: 'Sigurd' },
      { name: 'Erika' },
      { name: 'Lily' },
      { name: 'Poseidon' },
      { name: 'Nephthys' },
      { name: 'Bedivere' },
      { name: 'Ibaraki-doji' },
      { name: 'Nahema' },
      { name: 'Thor' },
      { name: 'Wrath-Samael' },
    ],
    S: [
      { name: 'Arthur' },
      { name: 'Merlin' },
      { name: 'Lancelot' },
      { name: 'Snow Girl' },
      { name: 'Bastet' },
      { name: 'Anubis' },
      { name: 'Greed Mammon' },
      { name: 'Horus' },
      { name: 'Afrodite' },
      { name: 'Shu' },
      { name: 'Hera' },
      { name: 'Kela' },
      { name: 'Shanna' },
      { name: 'Zashiki-warashi' },
      { name: 'Lavinia' },
      { name: 'Mordred' },
      { name: 'Shuten-doji' },
      { name: 'Guinevere' },
      { name: 'Penny' },
    ],
    A: [{ name: 'Tefnut' }, { name: 'Rose' }, { name: 'Leviathan' }],
    Situational: [
      { name: 'Loki' },
      { name: 'Belphegar' },
      { name: 'Nini' },
    ],
  },
};

// New Player Tier List (F2P Friendly)
// Only the regular recruitment characters: a limited recruitment character cannot be obtained
// on a new account, so it is not listed here whatever its strength.
export const NEW_PLAYER_TIER_LIST = {
  name: 'New Player / F2P Tier List',
  lastUpdated: '2026-12-06',
  description:
    'You can get any character from this list from day 1. This tier list focuses on accessibility for new players. The main problem early on is finding good damage dealers.',
  tiers: {
    UR: [],
    SSS: [
      { name: 'Apollo' },
      { name: 'Afrodite' },
      { name: 'Leviathan' },
      { name: 'Mordred' },
      { name: 'Penny' },
    ],
    SS: [
      { name: 'Jeanne D Arc' },
      { name: 'Kela' },
      { name: 'Shu' },
      { name: 'Shanna' },
      { name: 'Lancelot' },
      { name: 'Zashiki-warashi' },
      { name: 'Horus' },
      { name: 'Hera' },
    ],
    S: [{ name: 'Snow Girl' }, { name: 'Merlin' }, { name: 'Arthur' }, { name: 'Greed Mammon' }],
    A: [
      { name: 'Tefnut' },
      { name: 'Bastet' },
      { name: 'Artemis' },
      { name: 'Lyra' },
      { name: 'Anubis' },
      { name: 'Rose' },
    ],
    Situational: [{ name: 'Loki' }, { name: 'Belphegar' }, { name: 'Nini' }],
  },
};

// Export all tier lists
export const ALL_TIER_LISTS = {
  pve: PVE_TIER_LIST,
  pvp: PVP_TIER_LIST,
  'new-player': NEW_PLAYER_TIER_LIST,
};

const CHARACTER_BY_NAME = Object.fromEntries(
  ZONE_NOVA_CHARACTERS.map(character => [character.name, character])
);

function getTierLookup(listType) {
  const tierList = ALL_TIER_LISTS[listType];
  if (!tierList) return new Map();

  const lookup = new Map();
  Object.entries(tierList.tiers).forEach(([tier, characters]) => {
    characters.forEach(character => {
      lookup.set(character.name, tier);
    });
  });

  return lookup;
}

function getGroupOrder(groupBy) {
  return groupBy === 'role' ? ROLE_ORDER : CLASS_ORDER;
}

function createEmptyTierBuckets() {
  return Object.fromEntries(TIER_ORDER.map(tier => [tier, []]));
}

export function getGroupedTierSections(listType, groupBy = 'class') {
  const tierList = ALL_TIER_LISTS[listType];
  if (!tierList) return [];

  const sections = new Map();

  TIER_ORDER.forEach(tier => {
    const tierCharacters = tierList.tiers[tier] || [];

    tierCharacters.forEach(charInfo => {
      const character = CHARACTER_BY_NAME[charInfo.name];
      if (!character) return;

      const groupName = character[groupBy];
      if (!groupName) return;

      if (!sections.has(groupName)) {
        sections.set(groupName, {
          key: groupName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
          label: groupName,
          groupBy,
          tiers: createEmptyTierBuckets(),
        });
      }

      sections.get(groupName).tiers[tier].push({ name: character.name });
    });
  });

  const orderedGroups = getGroupOrder(groupBy);

  return [...sections.values()]
    .sort((left, right) => {
      const leftIndex = orderedGroups.indexOf(left.label);
      const rightIndex = orderedGroups.indexOf(right.label);

      if (leftIndex === -1 && rightIndex === -1) return left.label.localeCompare(right.label);
      if (leftIndex === -1) return 1;
      if (rightIndex === -1) return -1;
      return leftIndex - rightIndex;
    })
    .map(section => {
      const topTier = TIER_ORDER.find(tier => section.tiers[tier].length > 0) || 'Situational';
      const totalCharacters = TIER_ORDER.reduce(
        (count, tier) => count + section.tiers[tier].length,
        0
      );

      return {
        ...section,
        topTier,
        topCharacters: section.tiers[topTier],
        totalCharacters,
      };
    });
}

export function getRoleHighlights(listType) {
  return getGroupedTierSections(listType, 'role').map(section => ({
    key: section.key,
    label: section.label,
    topTier: section.topTier,
    topCharacters: section.topCharacters,
    totalCharacters: section.totalCharacters,
  }));
}

// Get character tier across all lists
export function getCharacterTiers(characterName) {
  const tiers = {};

  Object.entries(ALL_TIER_LISTS).forEach(([listType, tierList]) => {
    Object.entries(tierList.tiers).forEach(([tier, characters]) => {
      const found = characters.find(c => c.name === characterName);
      if (found) {
        tiers[listType] = {
          tier,
          listName: tierList.name,
        };
      }
    });
  });

  return tiers;
}

// Get all characters in a specific tier
export function getCharactersByTier(tierLevel, listType = 'pve') {
  const tierList = ALL_TIER_LISTS[listType];
  if (!tierList || !tierList.tiers[tierLevel]) return [];

  return tierList.tiers[tierLevel];
}

// Tier list changelog
export const TIER_LIST_CHANGELOG = [
  {
    date: '2026-12-10',
    changes: [
      'New character added: Yua (SS PvE, SSS PvP). Not listed for New Players: she is a limited recruitment character and cannot be obtained on a new account',
      "Yua is a Holy Disruptor built around Skill and Ultimate locks: her Skill [Hey, Wait a Sec!] deals 260% ATK to all enemies around the enemy with the highest ATK and prevents Character Skills for 1.5 seconds (3 seconds after Awakening 4), and her Ultimate [No False Starts!] deals 424.4% ATK to all enemies and prevents Ultimate Skills for 4 seconds. Enemies hit by her Skill get [False Start Warning] (-29.4% damage dealt for 4 seconds)",
      "Her passive [Now You Can't Cheat!] targets enemies that hold a death prevention effect: -35.3% Skill and -88.3% Ultimate damage multipliers at or below 30% HP, and [Ultimate Disruption] (-147.2% damage, healing and shield multipliers for 5 seconds) when they cast an Ultimate. Her combo skill [Curiosity Club] grants +30% Max HP and lowers the Ultimate damage multiplier of all enemies by 7% for every 9000 Max HP she has at battle start (up to 35%)",
      "Season synergy: Trial of Bravery season 32 (December 8 - December 22) lowers the target's all elemental resistances by 20% and defense by 30% for 10 seconds when a Holy DISRUPTOR deals damage",
      'Memory card added: The secret in summer (S for Disruptors)',
    ],
  },
  {
    date: '2026-12-06',
    changes: [
      'The New Player / F2P list now holds only the regular recruitment characters. Limited recruitment characters are no longer listed there: Bors, Medusa, Veronica, Poseidon, Set, Nephthys, Bedivere, Brynhild, Fenrir, Ootakemaru and Suzuka Gozen keep their PvE and PvP tiers',
    ],
  },
  {
    date: '2026-11-24',
    changes: [
      'New character added: Paimon (UR PvE, UR PvP). Not listed for New Players: she is a limited recruitment character and cannot be obtained on a new account',
      'Paimon is an Ice Healer built around [Dream Sand]: at battle start every ally gains Max HP, a 30% Max HP shield, 2 stacks of [Dream Sand] (each stack +20% DEF, +10% damage reduction, +36.7% healing received) and 1 [Dream Double] rescue charge that keeps them at 1 HP. Allies regain a stack every 3 seconds and spend 2 stacks on each Ultimate cast or when they take a hit at 50% HP or lower, triggering a team heal plus a shield',
      'Her combo skill grants all allies +25% ATK, +25% Max HP and +25% healing received, plus +10% healing dealt and -5% damage taken for every 500 ATK she has at battle start (up to 7 times each)',
      'Season synergy: Rift Surge XLII (November 24 - December 22, a 28-day window) buffs Frost damage by 50% and rewards healing allies holding 2 [Nightmare] stacks with [Sweet Dreams] (skill damage +45%, energy gain efficiency +30%)',
      'Memory card added: Midnight Pact (SSS for Healers)',
    ],
  },
  {
    date: '2026-11-10',
    changes: [
      'New character added: Nahema (SS PvE, SS PvP). Not listed for New Players: she is a limited recruitment character and cannot be obtained on a new account',
      'Nahema is a Fire Tank who scales entirely off Defense and punishes enemy healing: every ally holds [Covenant Flame] (damage taken -53% while held, each stack cuts incoming Defense Penetration by 35.3%, every new stack shields for 7.1% Max HP), replenished whenever an enemy receives healing or a new enemy enters. Her Ultimate grants [Blazing Oath] (damage reduction at 132% of base, stacks stop being consumed) and allies holding stacks revive with 1 HP vs Immortality or Tenacity enemies, up to 3 times each per battle',
      "Season synergy: Rift Surge XLI (November 10 - December 8, a 28-day window) buffs Blaze damage by 50% and grants +35% damage after a Guardian Ultimate, and Trial of Bravery 30 pairs her sustain with the 3% regen + [Tenacity] rule",
      'Memory card added: Crimson Invitation (SS for Tanks)',
      'Thor and Wrath-Samael moved from SSS to SS in both PvE and PvP',
      'Guinevere and Penny moved from SS to S in both PvE and PvP',
    ],
  },
  {
    date: '2026-11-06',
    changes: [
      'Suzuka Gozen moved from SS to SSS in PvE and from SSS to UR in PvP (New Players stays S)',
    ],
  },
  {
    date: '2026-11-05',
    changes: [
      'Gaia moved from SSS to SS in PvE and PvP: her healing output is falling behind Medusa and Jill',
      'Tank section note added: tanks are less important now, healing plus buffs and debuffs keep teams alive, supports with high DEF like Bors act as tank while the healer keeps them alive',
    ],
  },
  {
    date: '2026-10-27',
    changes: [
      "New characters added: Suzuka Gozen (SS PvE, SSS PvP, S for New Players) and Mila (UR PvE, UR PvP). Mila is not listed for New Players: she is an event-limited character and cannot be obtained on a new account",
      'Suzuka Gozen is a Holy Destroyer built around stacking banners: [Bow Draw] accelerates her Normal Attacks, [Keen Eye] raises Ultimate and Pursue damage, and consuming [Imperial Bell] + [Resonance] upgrades [Divine Tidebreaker] to 790% ATK with 380% ATK Holy Pursue splashes and [Mirror Fracture] Holy Resistance shred',
      "Season synergy: Trial of Bravery 29 pairs SUPPORTER Ultimates with DESTROYER Ultimate follow-ups ([Divine Punishment] 300% ATK Holy Pursue per target) which is Suzuka Gozen's showcase rule",
      'Mila is a Chaos Supporter mana engine: allies attacking [Candy Master] marked enemies earn [Begged Candy] (damage +4% and mana recovery +2% each), and [Full Load] at 8 [Candy Bag] grants team mana +1, ATK +40%, and Ultimate damage +20% for 5 seconds',
      "Memory cards added: Let's play with Suzuka (SSS for Destroyers) and Spooky Soup (SSS for Supporters)",
    ],
  },

  {
    date: '2026-10-13',
    changes: [
      'New character added: Ootakemaru (SS PvE, SSS PvP, S for New Players)',
      'Ice Attacker built around punishment: [Flow Severance] from her Skill and Ultimate reduces enemy healing and shields received by 150% for 4s (full anti-sustain)',
      'Ultimate [Moon Mirror: Flash] raises her ATK by 95% for 4s when casting begins, then strikes for 1050% of own ATK',
      'Passive [Mirror Blade] instantly counterattacks the highest-DEF enemy for 463.9% of their DEF as Ice Pursue Damage whenever an enemy begins casting an Ultimate, and every 4 enemy actions triggers a 223.3% ATK pursuit on the highest-ATK enemy',
      'Season synergy: Trial of Bravery 28 and Rift Surge XXXVIII rules both amplify ATTACKER damage and follow-up (Pursue) hits',
      'Memory card Drunk General added: SS for Attackers (signature card, ATK +39% and Pursue Damage +45% at max awaken, plus a 42% Max HP shield after casting an Ultimate)',
    ],
  },
  {
    date: '2026-09-29',
    changes: [
      'New character added: Fenrir (SS PvE, SSS PvP, S for New Players)',
      'Ice Disruptor built around denial: skill applies [Broken Edict] (-40% shield received, -18% Energy Recovery) to the highest-ATK and highest-DEF enemies, and strips 1 Energy from shielded targets',
      'Ultimate [Final Verdict] hits all enemies for 550% ATK and applies [Final Judgment]: -50% Energy Recovery and -50% shield received for 4s',
      'Passive [Judgment Seal] converts repeated hits into [Edict], locking enemy Ultimates for 2s (3s at Awakening 6, plus -15% all resistance and +15% damage taken)',
      'Team skill weakens all enemies at battle start (-8% DEF and -8% Energy Recovery, scaling to -48% DEF with her ATK)',
      'Memory card Wolf and Snowman added: SS for Disruptors (signature card, ATK% plus anti-shield and Energy Recovery reduction on hit)',
    ],
  },
  {
    date: '2026-09-15',
    changes: [
      'New character added: Brynhild (SSS, both PvE and PvP, S for New Players)',
      'Holy Warrior DPS who scales entirely off DEF: attacks deal DEF-based Holy damage and her passive [Soul Hue] gains permanent stacks when attacked (each stack +6% DEF, up to 12)',
      'Ultimate [Einherjar Judgment] executes the lowest-HP enemy (+195% damage, +94% DEF pen, +77% Holy res pen below 50% HP) and punishes death-prevention buffs with [Pending Judgment]',
      'Auto skill applies [Nethermark]: -130% healing received, -53% shields received, and DEF-based Holy DOT',
      'Memory card Afternoon Waiting added: SSS for Warriors (signature card, DEF% + Holy dmg + shield on ultimate)',
    ],
  },
  {
    date: '2026-09-04',
    changes: [
      'New character wave added: Bors, Medusa, Veronica, Poseidon, Set, Nephthys, Bedivere',
      'Sharin moved to SSS in PvE and PvP',
      'Lily moved to SS in PvP',
      'Bors added: UR in PvE and PvP, SS for New Players',
      'Fire Supporter with massive team offense: ULT grants all allies +171% ATK and +73% damage for 10s',
      'Berserk Blood stacks team-wide crit damage, healing, and energy regeneration from battle start',
      'Medusa added: UR in PvE and PvP, SS for New Players',
      'Wind Healer with a battle-start team shield and [Resurrection Coffin] revive (150% HP + Tenacity)',
      'ULT amps healing received by 73% and triggers emergency heals when allies drop below 50% HP',
      'Veronica added: SSS in PvE and PvP, S for New Players',
      'Holy Tank with team-wide stacking shields, damage reduction, and crit resistance; team skill converts her DEF into team survivability',
      'Poseidon added: SS in PvE and PvP, S for New Players',
      'Ice Tank with Tide stance swapping: Low Tide vortex (follow-up DMG + enemy DEF/CRIT shred) vs High Tide Sea Wall (team block + damage reduction)',
      'Set added: SSS in PvE and PvP, S for New Players',
      'Fire Attacker with a 3-stage ultimate (up to 694% ATK single-target) fueled by Infernal Fire stacks and [Pursue] follow-ups',
      'Nephthys added: SSS in PvE, SS in PvP, S for New Players',
      'Fire Destroyer with AOE anti-heal debuffs (Hellfire Sin), 36.7% bonus damage vs shielded enemies, and a channeled ULT that shreds DEF',
      'Bedivere added: SS in PvE and PvP, S for New Players',
      'Ice Disruptor: auto shreds 64.8% DEF; ULT applies [Frontline Edict]/[Enhanced Frontline Edict] (up to -45% DEF, -30% energy gain)',
      'CLASS_ORDER fixed to the 7 in-game classes (rename had left duplicate entries)',
      'Shu added to S in PvE and Ibaraki-doji added to SS in PvP (accidental omissions)',
    ],
  },
  {
    date: '2026-04-28',
    changes: [
      'Jill added: SS in PvE, PvP, and New Player tier lists',
      'New Holy Healer from Monochrome Realm with Tenacity and team-wide healing',
      'Ultimate grants all allies Tenacity for 6s and heals based on ATK',
      'A6 enhances first 3 Ultimates with additional Tenacity stacks',
    ],
  },
  {
    date: '2026-04-15',
    changes: [
      'Sharin added: UR in PvE, PvP, and New Player tier lists',
      'New Fire Supporter from Monochrome Realm with Qi stacking mechanic',
      'Ultimate provides massive ATK/DEF/Crit DMG buffs to top ATK and top DEF allies',
      'A1 doubles ultimate targets and first ULT is free, A6 grants permanent [Hold the Line]',
      'Passive grants team-wide stacking buffs: +11.5% healing/shield/damage and +3.3% energy recovery per Qi stack (max 10)',
    ],
  },
  {
    date: '2026-04-02',
    changes: [
      'Hiyori added: SS in PvE, SSS in PvP',
      'New Chaos Destroyer DPS and premier Pride-Lucifer counter with highest base ATK (1,683) and Crit Rate (57%)',
      'Ultimate destroys all target shields and deals 1060% ATK Chaos DMG with 114% bonus Crit Rate',
      'Passive provides 26.5% bonus DMG to shielded enemies with area explosion on shield break',
      'A1 ignores 74% DEF, A4 grants 50% ATK, A6 enhances Shield Burst and ignores 40% Chaos Resistance',
    ],
  },
  {
    date: '2026-03-25',
    changes: [
      'Guinevere moved to SS in PvE',
      'PvE tier list adjusted: Yuis promoted to SSS and Athena moved to SS',
      'Gluttony - Beelzebub added to SSS in both PvE and PvP',
      'Freya remains in SSS for PvE',
      'PvE and Arena PvP now use role highlights with class-based ranking sections',
      'Space-Time Rift and Guild Raid tier lists removed from the Zone Nova tier list page',
      'Update reflects current general PvE priority for story and event content',
    ],
  },
  {
    date: '2026-02-19',
    changes: [
      'Wrath-Samael added: SS in PvE, SSS in PvP, SS in Rift',
      'New Chaos Tank Tank with Neutralize mechanics and Wrath stack system',
      'Mainly a PVP unit - excels at controlling enemy aggression with taunt mechanic',
      'Team skill provides 15% Defense and Neutralize DMG Reduction based on Defense',
      'High ultimate cost limits PVE effectiveness but dominates PVP meta',
    ],
  },
  {
    date: '2026-02-04',
    changes: [
      'Pride-Lucifer added: SS in PvE, SSS in PvP, Rift, and Guild Raid',
      'New Chaos Warrior with Defense-scaling shields and Pride stack mechanic',
      'Enhanced Ultimate provides massive AOE damage (832.9% DEF) and team buffs',
      'A2 grants team HP regeneration after taking damage',
      'A6 provides 4 Pride stacks at battle start and 20% resistance bonus',
    ],
  },
  {
    date: '2026-01-20',
    changes: [
      'Tamamo-no-Mae added: SSS in PvE, PvP, Rift, and Guild Raid',
      'New Fire Supporter with Fox Flame stacking mechanic and massive Ultimate DMG buffs',
      'A1 grants 9 Fox Flame stacks at battle start for instant burst potential',
      'A6 provides DEF boost and extra Ten Ghost Marks on ally Ultimates',
      'Odin promoted to SSS in PvE and PvP (already SSS in Rift and Guild Raid)',
    ],
  },
  {
    date: '2026-01-07',
    changes: [
      'Shuten-doji added: SS in PvE, S in PvP, S in Rift, S in Guild Raid',
      'New Wind Destroyer DPS with Wind Evil DoT stacking mechanic',
      'Strong damage amplification passive (+62.9% damage to debuffed enemies)',
      'A6 grants 25% elemental resistance penetration',
    ],
  },
  {
    date: '2025-12-23',
    changes: [
      'Jorogumo added: SS in PvE, SS in PvP, SS in Rift, SS in Guild Raid',
      'New Chaos Healer with low-cost Ultimate (2 energy) and emergency healing mechanics',
      'A2 provides damage reduction and resistance buffs, A6 grants shields',
    ],
  },
  {
    date: '2025-12-16',
    changes: [
      'Sigurd added: SS in PvE, SS in PvP, SSS in Rift, SS in Guild Raid',
      'New Fire Attacker DPS with Dragon Blood mechanic and Enhanced Ultimate',
      'Excels in Rift content with high crit scaling and burst damage',
    ],
  },
  {
    date: '2025-11-25',
    changes: [
      'Morgan Le Fay added to SSS tier across all game modes',
      'New Holy buffer provides massive ATK/DEF buffs and damage reduction',
      'Ultimate cost of only 3 energy enables frequent buff cycles',
      'Stat transfer mechanic makes her versatile for all team compositions',
      'APEP added: SS in PvE, S in PvP, SS in Rifts, S in Guild Raid',
    ],
  },
  {
    date: '2025-08-05',
    changes: [
      'Initial tier list creation',
      'Thor moved to S+ tier across all lists after buff',
      'Athena promoted to S+ in PvE for versatility',
      'Gaia remains top tier healer',
      'Cleopatra dominates AOE content',
    ],
  },
];
