// Charlotte Character Data - Horizon Walker
// Extracted from the game's decrypted data tables (Dec 3 2026 build, hero 74 STAGED: unreleased,
// kit numbers may change; her weapon is in the data without a name or art yet, profile/story/skins are not)
import {
  validateCharacterData,
  sanitizeCharacterData,
  sanitizeHighlightPatterns,
} from '../../../utils/horizon-walker/data-validation.js';

const rawCharlotteData = {
  name: "Charlotte",
  image: "Charlotte",
  rarity: "EX",
  cost: 5,
  tags: ["EX Rarity"],

  description: "Charlotte is an EX rarity hero with a deployment cost of 5, a support doll whose staged kit applies [Traces of Mana] and [Mana Disruption], raises ally Crit Rate with 'What a Mess!', and hands allies AP with 'Devoted Love'. Her numbers below are staged game-table values and may change before release.",

  stats: {
    // STAGED numbers from the Dec 3 2026 tables: class rating increments are filled for one
    // stat only (SPI +4 per raise from raise 6), so primaries below equal the base values
    // and may change when the kit ships. Primaries at max rarity raise (base + class rating
    // increments), from game tables
    strength: '11',
    technic: '8',
    intelligence: '9',
    vitality: '10',
    agility: '5',

    maxHp: '595',
    spd: '48',
    meleeAtk: '140',
    rangedAtk: '102',
    magicAtk: '115',
    startingAp: '100',
    apRecovery: '92',
    accuracy: '102',
    evade: '64',
    critRate: '10',
    critDmg: '177',

    // Attribute boosts/DEF (Lv 60, full raises, inborn + default kit trait passives included)
    slashBoost: '-5',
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
    royalBond: { name: "Royal Bond", description: "When attacking, Maximilia performs a Support ATK using 'Decimation'." },
    iris: { name: "Iris", description: "Whenever you gain AP through a skill, gains an additional 20 AP. At the start of your turn, gains [Iris · Action] for 1R. Stacks up to 30 times." },
    aNannySDevotion: { name: "A Nanny's Devotion", description: "Can perform Support ATKs and Support Counterattacks. At the start of battle, Maximilia gains 30 AP. Formation Cost -2" },
    interested: { name: 'Interested', description: 'Special trait with no listed characteristics.' },
  },

  skills: {
    swiftAssistance: {
      gameKey: "SwiftAssistance",
      icon: "UI_SkillIcon_SwiftAssistance",
      name: "Swift Assistance",
      type: 'Skill',
      description: "A barrage of flying tableware wounds the enemy. Deals Slash DMG equal to N% of Melee ATK to the enemy. On a successful hit, if the target has [Traces of Mana], applies [Mana Disruption] to enemies within a 6m radius for 1R. [Traces of Mana]: When hit, applies [Mana Rift] for 1R. [Mana Disruption]: Reduces Slash DEF by {10,20,30,40,50,60,70,80,90,100} and prevents counterattacks. Stacks up to 5 times. This effect increases by up to 2000% when Crit Rate reaches 200%.",
    },
    whatAMess: {
      gameKey: "TotalChaos",
      icon: "UI_SkillIcon_TotalChaos",
      name: "What a Mess!",
      type: 'Skill',
      description: "A torrent of mysterious objects spills out from within. Deals Slash DMG equal to N% of Melee ATK to enemies within a 6m radius. On a successful hit, applies [Traces of Mana] to enemies for 1R and [Mana Refinement] to all allies for 1R. [Mana Refinement]: Increases Crit Rate by {0.5,1,1.5,2,2.5,3,3.5,4,4.5}%. Stacks up to 200 times. [Traces of Mana]: When hit, applies [Mana Rift] for 1R. [Mana Rift]: When attacked by Clara, takes additional Slash DMG proportional to Clara's Melee ATK. This effect and [Traces of Mana] are then removed. This damage increases by up to 300% when Clara's Crit Rate reaches 300%.",
    },
    devastatingCleanup: {
      gameKey: "DevastatingCleanup",
      icon: "UI_SkillIcon_DevastatingCleanup",
      name: "Devastating Cleanup",
      type: 'Skill',
      description: "On attack, deals additional Slash DMG equal to {100,120,140,160,180,200,220,240,260,280}% of Melee ATK to all enemies with 5 stacks of [Mana Disruption].",
    },
    devotedLove: {
      gameKey: "DevotedLove",
      icon: "UI_SkillIcon_DevotedLove",
      name: "Devoted Love",
      type: 'Skill',
      description: "Grants an ally AP equal to {100,110,120,130,140,150,160,170,180,190}% of your current AP. Then gains [Take Five]. [Take Five]: AP is fixed at 0 until the end of the round.",
    },
  },
  // STAGED (Dec 3 2026 build): the game ships this weapon's stats and skills, but no name, flavor text or art yet. The name is a wiki placeholder, not game text.
  weapon: {
    name: "Unnamed Mana Shard (unreleased)",
    type: "Mana Shard",
    rarity: 'EX',
    image: "Weapon_FullIMG_ShardOfSpell_ForCharlotte",
    maxLevel: 60,
    stats: {
      "Melee ATK (weapon)": "77",
      "Crit Rate (%)": "49%",
    },
    uniqueSkills: {
      unique: {
        name: "Unique: Nanny Maid's Mindset",
        type: 'Unique',
        description: "During battle, increases AP Recovery by {50,55,60,65,70}. At the start of battle, increases SPD by {250,275,300,325,350}%. This effect expires at the end of your turn.",
      },
      signature: {
        name: "Charlotte Signature: Nanny's Grace",
        type: 'Signature',
        description: "On attack, increases allies' Crit DMG by 10%. Stacks up to 10 times. If Base Crit Rate is 80% or higher at the start of battle, reduces all enemies' Slash DEF by 700 and grants allies 30 AP. When an ally attacks, they gain 30 AP until the end of that turn.",
      },
    },
    levelStats: {
      "Melee ATK (weapon)": [12.1, 77.0],
      "Crit Rate (%)": [7.7, 49.0],
    },
    exLevels: {
      effects: [
        { name: "During battle, increases AP Recovery by", valuesByLevel: "50 / 55 / 60 / 65 / 70" },
        { name: "At the start of battle, increases SPD by", valuesByLevel: "250% / 275% / 300% / 325% / 350%" },
      ],
    },
  },
  heroId: 74,

  story: "",
  rarityStages: {
    'EX': {
      strength: 11,
      technic: 8,
      intelligence: 9,
      vitality: 10,
      agility: 5,
      maxHp: 595,
      meleeAtk: 140,
      rangedAtk: 102,
      magicAtk: 115,
      evade: 64,
      apRecovery: 92,
      startingAp: 100
    },
    'EX 1': {
      strength: 11,
      technic: 8,
      intelligence: 9,
      vitality: 10,
      agility: 5,
      maxHp: 595,
      meleeAtk: 140,
      rangedAtk: 102,
      magicAtk: 115,
      evade: 64,
      apRecovery: 92,
      startingAp: 100
    },
    'EX 2': {
      strength: 11,
      technic: 8,
      intelligence: 9,
      vitality: 10,
      agility: 5,
      maxHp: 595,
      meleeAtk: 140,
      rangedAtk: 102,
      magicAtk: 115,
      evade: 64,
      apRecovery: 92,
      startingAp: 100
    },
    'EX 3': {
      strength: 11,
      technic: 8,
      intelligence: 9,
      vitality: 10,
      agility: 5,
      maxHp: 595,
      meleeAtk: 140,
      rangedAtk: 102,
      magicAtk: 115,
      evade: 64,
      apRecovery: 92,
      startingAp: 100
    },
    'EX 4': {
      strength: 11,
      technic: 8,
      intelligence: 9,
      vitality: 10,
      agility: 5,
      maxHp: 595,
      meleeAtk: 140,
      rangedAtk: 102,
      magicAtk: 115,
      evade: 64,
      apRecovery: 92,
      startingAp: 100
    },
    'EX 5': {
      strength: 11,
      technic: 8,
      intelligence: 9,
      vitality: 10,
      agility: 5,
      maxHp: 595,
      meleeAtk: 140,
      rangedAtk: 102,
      magicAtk: 115,
      evade: 64,
      apRecovery: 92,
      startingAp: 100
    },
    'EX 6': {
      strength: 11,
      technic: 8,
      intelligence: 9,
      vitality: 10,
      agility: 5,
      maxHp: 595,
      meleeAtk: 140,
      rangedAtk: 102,
      magicAtk: 115,
      evade: 64,
      apRecovery: 92,
      startingAp: 100
    },
  },
};

// Sanitize and validate the character data
export const charlotteData = sanitizeCharacterData(rawCharlotteData);
export const charlotteSEO = {
  title: `Charlotte - Horizon Walker Character Guide`,
  description: "Staged kit guide for Charlotte, EX rarity 5 cost hero in Horizon Walker. Skills and traits from the current game tables.",
};

const rawHighlighting = {
  damage: /\b(?:\d{1,3}%\s+of\s+\w{3,15}\s+ATK|\d{1,3}%\s+as\s+\w{3,15}\s+DMG|\w{3,15}\s+DMG)\b/gi,
  effects: /\[([^\[\]]{1,150})\]/g,
  buffsDebuffs: /\b(?:shield|critical\s+hit|unavoidable|unblockable|counterattack|taunt|weakness\s+attack|buff|debuff|heal|recover|purification|extra\s+action)\b/gi,
  percentages: /\b(\d{1,3}%)\b/gi,
  keywords: /\b(?:reduces?|deals?|inflicts?|additional|equal\s+to|applies?|gains?|grants?|lasting|successful|activates?|increases?|decreases?|deployed|battle|allies|recovers?|defeated|duration|turn|start|end|rounds?|for\s+\d{1,3}\s+rounds?)\b/gi,
  attributes: /\b(?:AP|Magic\s+ATK|Immaterial|Physical|Slash|Pierce|Crush|Heat|Cold|Electric|Poison|Evasion|ATK|AP\s+recovery|all\s+ATK|DEF|max\s+HP|HP|Speed|Accuracy|Crit\s+Rate|Crit\s+DMG)\b/gi,
  searchableTerms: [
    "Charlotte",
    "EX",
    5,
    ...rawCharlotteData.tags,
  ],
  skillNames: Object.keys(rawCharlotteData.skills || {})
    .map(key => rawCharlotteData.skills[key]?.name)
    .filter(Boolean),
  traitNames: Object.keys(rawCharlotteData.uniqueTraits || {})
    .map(key => rawCharlotteData.uniqueTraits[key]?.name)
    .filter(Boolean),
};

export const charlotteHighlighting = sanitizeHighlightPatterns(rawHighlighting);

export { rawCharlotteData };
