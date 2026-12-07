// Nika Character Data - Horizon Walker
// Based on the Zone Nova character data structure
import {
  validateCharacterData,
  sanitizeCharacterData,
  sanitizeHighlightPatterns,
} from '../../../utils/horizon-walker/data-validation.js';

const rawNikaData = {
  // Basic Character Information
  name: 'Nika',
  image: 'Nika', // Character image filename without extension
  rarity: 'EX', // EX, SS, S, A, B
  cost: 4, // Deployment cost
  tags: [
    'Assassin',
    'Melee DPS',
    'Pierce Damage',
    'Poison Damage',
    'DoT',
    'Stealth',
    'High Mobility',
    'Debuffer',
    'Shadow Steps',
    'Catsidhe',
    "Petal's Shadow",
    'Valo Lana',
  ], // Character role tags

  // Character Stats (Level 60)
  stats: {
    // Basic Stats
    strength: '14',
    technic: '10',
    intelligence: '6',
    vitality: '9',
    agility: '19',

    // Key Stats
    meleeAtk: '179',
    rangedAtk: '128',
    magicAtk: '76',
    maxHp: '576',
    spd: '123',
    startingAp: '140',
    apRecovery: '132',
    accuracy: '109',
    evade: '268',
    critRate: '10',
    critDmg: '150',

    // Attribute Boost
    slashBoost: '4',
    pierceBoost: '4',
    crushBoost: '4',
    heatBoost: '0',
    coldBoost: '0',
    electricBoost: '0',
    immaterialBoost: '0',
    poisonBoost: '0',

    // Attribute Defense
    slashDef: '0',
    pierceDef: '0',
    crushDef: '0',
    heatDef: '0',
    coldDef: '0',
    electricDef: '0',
    immaterialDef: '-100',
    poisonDef: '0',
    blockRate: '0',
  },

  // Character Description
  description:
    'A skilled Catsidhe assassin known as "Petal\'s Shadow" from Valo Lana, specializing in poison-based attacks and stealth operations.',

  // Character Profile
  profile: {
    age: '23',
    racial: 'Catsidhe',
    homeland: 'Ere, Square Path',
    height: '158cm',
    birthday: 'April 2nd',
    bwhRatio: '81(G)-49-90',
  },

  // Character Story
  story:
    'Like many Catsidhe, Nika chose the path of a professional assassin under "Valo Lana." As an honorable member of Valo Lana, she assassinated quite a few villains, earning herself the nickname "Petal\'s Shadow" for her distinctive petal-shaped blade. After the Rift Crisis, Valo Lana fortunately discovered an underground Rift and, despite heavy sacrifices, managed to migrate to Earth through it. However, with assassination being illegal on Earth, Nika quickly found herself without purpose and fell into despair. Introverted and timid, she spent much of her time confined to the house assigned to Valo Lana, with her self-esteem inevitably plummeting. The news of the Bureau of Rift Management recruiting Vanguards offered her a new sense of purpose. As an expert in assassination, the chance to continue her work meant that she could regain her confidence.',

  // Unique Traits
  uniqueTraits: {
    dirtyPairMarhim: {
      name: 'Dirty Pair · Marhim',
      description:
        "Activates the Level 1 passive skill [Dirty Pair · Marhim]. [Dirty Pair · Marhim]: When Marhim attacks, supports with the 'Dirty Pair · Dagger Throw' skill. Gains [Shadow Step] effect for 1 round afterwards. Dirty Pair · Dagger Throw: Throws a dagger at an enemy within 7m, dealing Pierce DMG equal to 70% of Melee ATK.",
    },
    lackOfPresence: {
      name: 'Lack of Presence',
      description:
        'Activates the Level 1 passive skill [Lack of Presence]. [Lack of Presence]: If there are no enemies within 3m, gains the [Shadow Step] effect for 2 rounds.',
    },
    catsidhe: {
      name: 'Catsidhe',
      description: 'Agility 2',
    },
    interested: {
      name: 'Interested',
      description: 'Unlocks at Gift Affection Level 5: becomes active after reaching 2,000 affection points through gift-giving. Special trait with no listed characteristics.',
    },
  },

  // Skills and Passive
  skills: {
    catAttack: {
      gameKey: 'CatLikeRaid',
      icon: 'UI_SkillIcon_DualSword',
      name: 'Cat Attack',
      level: '10/10',
      type: 'Skill',
      apCost: 30,
      cooldown: 0,
      damage: {
        type: 'Melee ATK',
        value: '114%',
      },
      description:
        'After attacking the designated enemy, leaps low backward to move 4m away from the target. Deals Pierce DMG equal to 114% of melee ATK.',
    },
    shadowStep: {
      gameKey: 'ShadowStep',
      icon: 'UI_SkillIcon_ShadowStep',
      name: 'Shadow Step',
      level: '10/10',
      type: 'Passive',
      apCost: 0,
      cooldown: 0,
      description:
        "If not under the Stealth effect at the end of the turn and there are no enemies within a 5m radius, gains the [Shadow Steps] effect for 1R. At the start of own turn, if under the Stealth effect, gains the [Shining Steps from the Shadows] effect. While in Stealth, can perform a support attack using the 'Dirty Pair · Dagger Throw' skill. [Shadow Steps]: Enters Stealth, preventing the user from becoming a target of enemy skills. [Shining Steps from the Shadows]: Increases SPD by 57. This effect is removed at the end of the turn.",
    },
    poisonArrow: {
      gameKey: 'ToxicBolt',
      icon: 'UI_SkillIcon_ToxicBolt',
      name: 'Poison Arrow',
      level: '10/10',
      type: 'Skill',
      apCost: 30,
      cooldown: 2,
      damage: {
        type: 'Melee ATK',
        value: '57%',
      },
      description:
        "Targets up to 3 enemies in order of proximity and throws poisoned arrows drenched in a specially prepared toxin. On hit, deals Pierce DMG equal to N% of Melee ATK and applies 1 stack of [Necrotoxin]. - [Necrotoxin]: Accumulates a Necrotoxin value equal to {100,110,120,130,140,150,160,170,180,190}% of the caster's Accuracy. Newly accumulated Necrotoxin values are affected by the caster's Additional DMG Boost and Poison Boost. At the start of each round, affected targets take additional Poison DMG equal to 100% of their accumulated Necrotoxin value. Effects of the same name stack up to 6 times.",
    },
    lethalPoison: {
      gameKey: 'DeadlyPoison',
      icon: 'UI_SkillIcon_DeadlyPoison',
      name: 'Deadly Poison',
      level: '10/10',
      type: 'Skill',
      apCost: 60,
      cooldown: 3,
      damage: {
        type: 'Melee ATK',
        value: '57%',
      },
      description:
        "On a successful hit, applies 1 stack of [Necrotoxin] to the target. When attacking a target already affected by [Necrotoxin], deals additional Poison DMG equal to {30,33,36,39,42,45,48,51,54,57}% of the accumulated Necrotoxin value. This additional damage is not affected by the caster's Additional DMG Boost or Poison Boost. - [Necrotoxin]: Accumulates a Necrotoxin value equal to {100,110,120,130,140,150,160,170,180,190}% of the caster's Accuracy. Newly accumulated Necrotoxin values are affected by the caster's Additional DMG Boost and Poison Boost. At the start of each round, affected targets take additional Poison DMG equal to 100% of their accumulated Necrotoxin value. Effects of the same name stack up to 6 times.",
    },
    poisonAccumulation: {
      gameKey: 'PoisonAccumulation',
      icon: 'UI_SkillIcon_PoisonAccumulation',
      name: 'Poison Accumulation',
      level: '10/10',
      type: 'Passive',
      apCost: 0,
      cooldown: 0,
      description:
        'At the start of any turn and upon activation of any of own skills, reduces Poison DEF of all enemies within a 5m radius by 200 until the end of the turn.',
    },
  },

  // Weapon
  weapon: {
    name: "The Ninth Bite",
    flavor: "This weapon is crafted from the venomous fang extracted from the ninth head of a creature considered one of the most horrific disasters in Cathria's history. Despite having lost its life, the venom remains lethally brutal. It has been processed using special techniques and equipped with various protective measures for weapon use. The fish-like form is a result of this unique crafting method.",
    type: "Twin Swords",
    rarity: 'EX',
    image: "Weapon_FullIMG_TheFishIsPoisonous",
    imageOnR2: true,
    maxLevel: 60,
    stats: {
      "Melee ATK (weapon)": "77",
      "Accuracy (%)": "+98%",
    },
    uniqueSkills: {
      unique: {
        name: "Death Sentence",
        type: 'Unique',
        description: "Increases Poison Boost by {40,50,60,70,80}%. On successful attack, deals additional Poison DMG equal to {60,75,90,105,120}% of ACC",
      },
      signature: {
        name: "Nika Signature: Venomous Fragrance",
        type: 'Signature',
        description: "At the start of a random turn or when the user activates a skill, all enemies within 5m are afflicted with Poison Scent. If a target under Poison Scent possesses the [Necrotoxin] effect at the end of the turn, they take Additional Poison DMG equal to 20% of their accumulated [Necrotoxin].",
      },
    },
    levelStats: {
      "Melee ATK (weapon)": [12.1, 77.0],
      "Accuracy (%)": [15.4, 98.0],
    },
    exLevels: {
      effects: [
        { name: "Increases Poison Boost", valuesByLevel: "40% / 50% / 60% / 70% / 80%" },
        { name: "On successful attack, deals additional Poison DMG equal", valuesByLevel: "60% / 75% / 90% / 105% / 120%" },
      ],
    },
  },
  heroId: 39,

  rarityStages: {
    'EX': {
      strength: 12,
      technic: 10,
      intelligence: 6,
      vitality: 8,
      agility: 16,
      maxHp: 512,
      meleeAtk: 153,
      rangedAtk: 128,
      magicAtk: 76,
      evade: 230,
      apRecovery: 125,
      startingAp: 133
    },
    'EX 1': {
      strength: 12,
      technic: 10,
      intelligence: 6,
      vitality: 8,
      agility: 17,
      maxHp: 512,
      meleeAtk: 153,
      rangedAtk: 128,
      magicAtk: 76,
      evade: 243,
      apRecovery: 127,
      startingAp: 135
    },
    'EX 2': {
      strength: 13,
      technic: 10,
      intelligence: 6,
      vitality: 8,
      agility: 17,
      maxHp: 512,
      meleeAtk: 166,
      rangedAtk: 128,
      magicAtk: 76,
      evade: 243,
      apRecovery: 127,
      startingAp: 135
    },
    'EX 3': {
      strength: 13,
      technic: 10,
      intelligence: 6,
      vitality: 9,
      agility: 17,
      maxHp: 576,
      meleeAtk: 166,
      rangedAtk: 128,
      magicAtk: 76,
      evade: 243,
      apRecovery: 127,
      startingAp: 135
    },
    'EX 4': {
      strength: 13,
      technic: 10,
      intelligence: 6,
      vitality: 9,
      agility: 18,
      maxHp: 576,
      meleeAtk: 166,
      rangedAtk: 128,
      magicAtk: 76,
      evade: 256,
      apRecovery: 130,
      startingAp: 138
    },
    'EX 5': {
      strength: 14,
      technic: 10,
      intelligence: 6,
      vitality: 9,
      agility: 18,
      maxHp: 576,
      meleeAtk: 179,
      rangedAtk: 128,
      magicAtk: 76,
      evade: 256,
      apRecovery: 130,
      startingAp: 138
    },
    'EX 6': {
      strength: 14,
      technic: 10,
      intelligence: 6,
      vitality: 9,
      agility: 19,
      maxHp: 576,
      meleeAtk: 179,
      rangedAtk: 128,
      magicAtk: 76,
      evade: 268,
      apRecovery: 132,
      startingAp: 140
    },
  },
};

// Validate and sanitize the character data
const validation = validateCharacterData(rawNikaData);
if (!validation.isValid) {
  throw new Error(`Character data validation failed: ${validation.errors.join(', ')}`);
}

// Export sanitized character data
export const nikaData = sanitizeCharacterData(rawNikaData);

// Highlighting terms for this character - optimized to prevent ReDoS attacks
const rawHighlightPatterns = {
  damage: /\b(?:\d{1,3}%\s+of\s+\w{3,15}\s+ATK|\d{1,3}%\s+as\s+\w{3,15}\s+DMG|\w{3,15}\s+DMG)\b/gi,
  effects: /\[([^[\]]{1,150})]/g,
  buffsDebuffs:
    /\b(?:Dirty\s+Pair|Lack\s+of\s+Presence|Shadow\s+Steps|Shining\s+Steps\s+from\s+the\s+Shadows|Necrotoxin|Poison\s+Accumulation|Death\s+Sentence|Venomous\s+Fragrance|stealth|poison-soaked|potent\s+reactive\s+poison)\b/gi,
  percentages: /\b(\d{1,3}%)\b/g,
  statChanges: /\b(?:reduces?|increases?|decreases?)\s+(?:\w{1,15}\s+){0,5}by\s+(\d{1,3}%?)\b/gi,
  keywords:
    /\b(?:Valo\s+Lana|Petal's\s+Shadow|Catsidhe|Rift\s+Crisis|Bureau\s+of\s+Rift\s+Management|Vanguards|Ere|Square\s+Path|professional\s+assassin|petal-shaped\s+blade|underground\s+Rift|introverted|timid|self-esteem|villains|heavy\s+sacrifices|intoxicates|accumulating\s+stacks)\b/gi,
  attributes:
    /\b(?:AP|Melee\s+ATK|Ranged\s+ATK|Magic\s+ATK|Pierce|Slash|Crush|Physical|Heat|Cold|Electric|Immaterial|Poison|SPD|CRIT\s+rate|CRIT\s+DMG|Accuracy|Evade|HP|Max\s+HP|AP\s+Recovery|Intelligence|Strength|Technic|Vitality|Agility|Poison\s+DEF|Poison\s+Boost|ACC)\b/gi,
};

// Export sanitized highlighting patterns
export const nikaHighlighting = sanitizeHighlightPatterns(rawHighlightPatterns);

// SEO metadata
export const nikaSEO = {
  title: 'Nika - Horizon Walker Character Guide',
  description:
    'Complete guide for Nika, an EX rarity Assassin character in Horizon Walker. Skilled Catsidhe assassin specializing in poison damage, stealth, and DoT effects.',
  keywords: [
    'Nika',
    'Horizon Walker',
    'EX rarity',
    'assassin',
    'catsidhe',
    'poison damage',
    'DoT',
    'stealth',
    'pierce damage',
    "Petal's Shadow",
    'Valo Lana',
    'necrotoxin',
    'guide',
    'stats',
    'build',
  ],
};
