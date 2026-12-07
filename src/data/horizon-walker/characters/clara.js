// Clara Character Data - Horizon Walker
// Extracted from the game's decrypted data tables (Dec 3 2026 build, hero 73 STAGED: unreleased,
// kit numbers may change; her weapon is in the data without a name or art yet, profile/story/skins are not)
import {
  validateCharacterData,
  sanitizeCharacterData,
  sanitizeHighlightPatterns,
} from '../../../utils/horizon-walker/data-validation.js';

const rawClaraData = {
  name: "Clara",
  image: "Clara",
  rarity: "EX",
  cost: 7,
  tags: ["EX Rarity"],

  description: "Clara is an EX rarity hero with a deployment cost of 7, a slash damage dealer whose staged kit banks AP through 'Take a Breather' and converts stored AP into bonus Slash DMG with 'Myth Cleaver'. Her numbers below are staged game-table values and may change before release.",

  stats: {
    // STAGED numbers from the Dec 3 2026 tables: class rating increments are filled for one
    // stat only (SPI +4 per raise from raise 6), so primaries below equal the base values
    // and may change when the kit ships. Primaries at max rarity raise (base + class rating
    // increments), from game tables
    strength: '16',
    technic: '8',
    intelligence: '7',
    vitality: '8',
    agility: '14',

    maxHp: '537',
    spd: '72',
    meleeAtk: '210',
    rangedAtk: '105',
    magicAtk: '89',
    startingAp: '122',
    apRecovery: '117',
    accuracy: '102',
    evade: '179',
    critRate: '10',
    critDmg: '150',

    // Attribute boosts/DEF (Lv 60, full raises, inborn + default kit trait passives included)
    slashBoost: '0',
    pierceBoost: '0',
    crushBoost: '0',
    heatBoost: '0',
    coldBoost: '0',
    electricBoost: '0',
    immaterialBoost: '0',
    poisonBoost: '0',
    slashDef: '0',
    pierceDef: '0',
    crushDef: '0',
    heatDef: '0',
    coldDef: '0',
    electricDef: '0',
    immaterialDef: '0',
    poisonDef: '0',
    blockRate: '0',
  },

  // The trait rows carry no names of their own yet; each name below is the name of the passive skill the trait grants (SkillList 'Trait: ...' rows), text from the Trait table.
  uniqueTraits: {
    royalBond: { name: "Royal Bond", description: "When attacking, Maximilia performs a Support ATK." },
    iris: { name: "Iris", description: "Whenever you gain AP through a skill, gains an additional 20 AP. At the start of your turn, gains [Iris · Action] for 1R. Stacks up to 30 times." },
    masterAndDisciple: { name: "Master and Disciple", description: "When Maximilia attacks, performs an Additional Response using 'Scattering Blade'. Can perform Support ATKs outside your turn. At the start of battle, Maximilia gains 30 AP." },
    interested: { name: 'Interested', description: 'Special trait with no listed characteristics.' },
  },

  skills: {
    silverStreak: {
      gameKey: "SilverFlash",
      icon: "UI_SkillIcon_SilverFlash",
      name: "Silver Streak",
      type: 'Skill',
      description: "Dashes forward and slashes the enemy. Deals Slash DMG equal to N% of Melee ATK to the enemy.",
    },
    scatteringBlade: {
      gameKey: "ScatteringSword",
      icon: "UI_SkillIcon_ScatteringSword",
      name: "Scattering Blade",
      type: 'Skill',
      description: "Uses sword fragments to inflict lasting wounds on enemies. Deals Slash DMG equal to N% of Melee ATK to enemies within a 6m radius. On a successful hit, applies [Traces of Mana] for 1R. [Traces of Mana]: When hit, applies [Mana Rift] for 1R. [Mana Rift]: When hit by Clara, takes additional Slash DMG equal to 300% of Clara's Melee ATK. This effect and [Traces of Mana] are then removed. This damage increases by up to 300% when Clara's Crit Rate reaches 300%.",
    },
    takeABreather: {
      gameKey: "CatchYourBreath",
      icon: "UI_SkillIcon_CatchYourBreath",
      name: "Take a Breather",
      type: 'Skill',
      description: "When using Standby, gains [Take a Breather] stacks equal to your current AP, then reduces your AP to 0. At the start of an ally's turn other than your own, gains AP equal to {100,110,120,130,140,150,160,170,180,190}% of your [Take a Breather] stacks. This effect can activate up to 3 times per round.",
    },
    mythCleaver: {
      gameKey: "MythCleave",
      icon: "UI_SkillIcon_MythCleave",
      name: "Myth Cleaver",
      type: 'Skill',
      description: "Gathers all your strength to conjure a massive sword and deliver a powerful strike. Deals Slash DMG equal to N% of Melee ATK to enemies within a 3m radius. Then consumes all remaining AP to deal additional Slash DMG equal to {100,110,120,130,140,150,160,170,180,190}% of Melee ATK. This additional damage increases by 20% for each AP consumed by this skill. On a critical hit, deals the same additional Slash DMG once more to enemies within a 7m radius.",
    },
  },
  // STAGED (Dec 3 2026 build): the game ships this weapon's stats and skills, but no name, flavor text or art yet. The name is a wiki placeholder, not game text.
  weapon: {
    name: "Unnamed Mana Shard (unreleased)",
    type: "Mana Shard",
    rarity: 'EX',
    image: "Weapon_FullIMG_ShardOfSpell_ForClara",
    maxLevel: 60,
    stats: {
      "Melee ATK (weapon)": "77",
      "Crit Rate (%)": "49%",
    },
    uniqueSkills: {
      unique: {
        name: "Unique: Combat Maid's Mindset",
        type: 'Unique',
        description: "During battle, increases Crit DMG by {50,100,150,200,250}%. During battle, increases Slash Boost by {30,60,90,120,150}%.",
      },
      signature: {
        name: "Clara Signature: Myth's End",
        type: 'Signature',
        description: "On attack, increases allies' Crit DMG by 10%. Stacks up to 10 times. If your base Crit Rate is 80% or higher at the start of battle, increases allies' Melee ATK by 150%, Slash Boost by 150%, and Crit DMG by 250%. On attack, applies [Mythslayer] to the enemy for 1 turn. [Mythslayer]: Increases DMG taken by 1% for every 10,000 Max HP, up to 100%. This effect also applies to the additional damage dealt by 'Myth Cleaver'.",
      },
    },
    levelStats: {
      "Melee ATK (weapon)": [12.1, 77.0],
      "Crit Rate (%)": [7.7, 49.0],
    },
    exLevels: {
      effects: [
        { name: "During battle, increases Crit DMG by", valuesByLevel: "50% / 100% / 150% / 200% / 250%" },
        { name: "During battle, increases Slash Boost by", valuesByLevel: "30% / 60% / 90% / 120% / 150%" },
      ],
    },
  },
  heroId: 73,

  story: "",
  rarityStages: {
    'EX': {
      strength: 16,
      technic: 8,
      intelligence: 7,
      vitality: 8,
      agility: 14,
      maxHp: 537,
      meleeAtk: 210,
      rangedAtk: 105,
      magicAtk: 89,
      evade: 179,
      apRecovery: 117,
      startingAp: 122
    },
    'EX 1': {
      strength: 16,
      technic: 8,
      intelligence: 7,
      vitality: 8,
      agility: 14,
      maxHp: 537,
      meleeAtk: 210,
      rangedAtk: 105,
      magicAtk: 89,
      evade: 179,
      apRecovery: 117,
      startingAp: 122
    },
    'EX 2': {
      strength: 16,
      technic: 8,
      intelligence: 7,
      vitality: 8,
      agility: 14,
      maxHp: 537,
      meleeAtk: 210,
      rangedAtk: 105,
      magicAtk: 89,
      evade: 179,
      apRecovery: 117,
      startingAp: 122
    },
    'EX 3': {
      strength: 16,
      technic: 8,
      intelligence: 7,
      vitality: 8,
      agility: 14,
      maxHp: 537,
      meleeAtk: 210,
      rangedAtk: 105,
      magicAtk: 89,
      evade: 179,
      apRecovery: 117,
      startingAp: 122
    },
    'EX 4': {
      strength: 16,
      technic: 8,
      intelligence: 7,
      vitality: 8,
      agility: 14,
      maxHp: 537,
      meleeAtk: 210,
      rangedAtk: 105,
      magicAtk: 89,
      evade: 179,
      apRecovery: 117,
      startingAp: 122
    },
    'EX 5': {
      strength: 16,
      technic: 8,
      intelligence: 7,
      vitality: 8,
      agility: 14,
      maxHp: 537,
      meleeAtk: 210,
      rangedAtk: 105,
      magicAtk: 89,
      evade: 179,
      apRecovery: 117,
      startingAp: 122
    },
    'EX 6': {
      strength: 16,
      technic: 8,
      intelligence: 7,
      vitality: 8,
      agility: 14,
      maxHp: 537,
      meleeAtk: 210,
      rangedAtk: 105,
      magicAtk: 89,
      evade: 179,
      apRecovery: 117,
      startingAp: 122
    },
  },
};

// Sanitize and validate the character data
export const claraData = sanitizeCharacterData(rawClaraData);
export const claraSEO = {
  title: `Clara - Horizon Walker Character Guide`,
  description: "Staged kit guide for Clara, EX rarity 7 cost hero in Horizon Walker. Skills and traits from the current game tables.",
};

const rawHighlighting = {
  damage: /\b(?:\d{1,3}%\s+of\s+\w{3,15}\s+ATK|\d{1,3}%\s+as\s+\w{3,15}\s+DMG|\w{3,15}\s+DMG)\b/gi,
  effects: /\[([^\[\]]{1,150})\]/g,
  buffsDebuffs: /\b(?:shield|critical\s+hit|unavoidable|unblockable|counterattack|taunt|weakness\s+attack|buff|debuff|heal|recover|purification|extra\s+action)\b/gi,
  percentages: /\b(\d{1,3}%)\b/gi,
  keywords: /\b(?:reduces?|deals?|inflicts?|additional|equal\s+to|applies?|gains?|grants?|lasting|successful|activates?|increases?|decreases?|deployed|battle|allies|recovers?|defeated|duration|turn|start|end|rounds?|for\s+\d{1,3}\s+rounds?)\b/gi,
  attributes: /\b(?:AP|Magic\s+ATK|Immaterial|Physical|Slash|Pierce|Crush|Heat|Cold|Electric|Poison|Evasion|ATK|AP\s+recovery|all\s+ATK|DEF|max\s+HP|HP|Speed|Accuracy|Crit\s+Rate|Crit\s+DMG)\b/gi,
  searchableTerms: [
    "Clara",
    "EX",
    7,
    ...rawClaraData.tags,
  ],
  skillNames: Object.keys(rawClaraData.skills || {})
    .map(key => rawClaraData.skills[key]?.name)
    .filter(Boolean),
  traitNames: Object.keys(rawClaraData.uniqueTraits || {})
    .map(key => rawClaraData.uniqueTraits[key]?.name)
    .filter(Boolean),
};

export const claraHighlighting = sanitizeHighlightPatterns(rawHighlighting);

export { rawClaraData };
