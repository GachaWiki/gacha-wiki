// Yvonna Character Data - Horizon Walker
// Based on the Zone Nova character data structure
import {
  validateCharacterData,
  sanitizeCharacterData,
  sanitizeHighlightPatterns,
} from '../../../utils/horizon-walker/data-validation.js';

const rawYvonnaData = {
  // Basic Character Information
  name: 'Yvonna',
  image: 'Yvonna', // Character image filename without extension
  rarity: 'EX', // EX, SS, S, A, B
  cost: 5, // Deployment cost
  tags: [
    'Mage',
    'Support',
    'Frostmancer',
    'Cold Magic',
    'Area Control',
    'Support Attack',
    'Team Buffer',
    'Cold Damage',
    'Debuffer',
    'Fleet Officer',
    'Orphan Mage',
    'Frost Storm',
    'Tranel Republic',
    'Human (Noctis Nebula)',
    'Cold-blooded',
    'Hoarfrost',
  ], // Character role tags

  // Character Stats (Level 60)
  stats: {
    // Basic Stats
    strength: '7',
    technic: '8',
    intelligence: '18',
    vitality: '12',
    agility: '11',

    // Key Stats
    meleeAtk: '102',
    rangedAtk: '115',
    magicAtk: '257',
    maxHp: '768',
    spd: '86',
    startingAp: '140',
    apRecovery: '109',
    accuracy: '102',
    evade: '140',
    critRate: '8',
    critDmg: '150',

    // Attribute Boost
    slashBoost: '0',
    pierceBoost: '0',
    crushBoost: '0',
    heatBoost: '0',
    coldBoost: '6',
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
    immaterialDef: '0',
    poisonDef: '0',
    blockRate: '0',
  },

  // Character Description
  description:
    'A Frostmancer from Tranel Republic who learned dangerous frost magic as an orphan. She acts kindly like a doll to avoid suspicion, serving as a fleet officer under Vlissing.',

  // Character Profile
  profile: {
    age: '25',
    racial: 'Human (Noctis Nebula)',
    homeland: 'Tranel Republic, Reina',
    height: '167cm',
    birthday: 'December 31st',
    bwhRatio: '80(F)-49-90',
  },

  // Character Story
  story:
    "In Tranel, learning the magic of frost is an extremely dangerous endeavor. Those who master it are often seen as people who halt the natural flow, and thus face religious and social suspicion, even if they manage to attain noble titles - often being talked about behind their backs. For this reason, most Frostmancers are orphans who begin learning frost magic from a very young age. Yvonna was one of these orphans. She learned various dangerous frost spells as a child and was selected as an officer in charge of fleet attacks under Vlissing's command. In the process, she learned to act kindly towards everyone in order not to appear dangerous, and she realized that controlling her emotions allowed her to avoid some of the scrutiny. As a result, she learned to greet others with a smile, almost like a doll. During the process of escaping from Tranel to Earth, she played a significant role, earning the trust of many people, and now, she has become able to work openly in the light.",

  // Unique Traits
  uniqueTraits: {
    tranelsColdBlooded: {
      name: "Tranel's Cold-blooded",
      description:
        "Activates the Level 1 passive skill [Tranel's Cold Commander]. [Tranel's Cold Commander]: During battle, increases allies' Support Attack DMG by 12%, and increases all allies' Basic Attack DMG (excluding self) by 12%.",
    },
    hoarfrost: {
      name: 'Hoarfrost',
      description:
        'Activates the Level 3 passive skill [Snowfall]. [Snowfall]: At the Start of Round, gain the [Snowfall] effect. [Snowfall]: Cold Boost increases by 12%. This effect stacks up to 3 times.',
    },
    marlon: {
      name: 'Marlon',
      description: 'Strength 1, Technic 1, Intelligence 1',
    },
    interested: {
      name: 'Interested',
      description: 'Unlocks at Gift Affection Level 5: becomes active after reaching 2,000 affection points through gift-giving. Special trait with no listed characteristics.',
    },
  },

  // Skills and Passive
  skills: {
    surroundingFrost: {
      gameKey: 'SharpWave',
      icon: 'UI_SkillIcon_SharpWave',
      name: 'Sharp Wave',
      level: '10/10',
      type: 'Skill',
      apCost: 40,
      cooldown: 0,
      damage: {
        type: 'Magic ATK',
        value: '95%',
      },
      description:
        'Targets an enemy and unleashes blades of water in a 25º, 7m cone. Deals Slash DMG equal to N% of Magic ATK, restores HP to allies along the path by {20,22,24,26,28,30,32,34,36,38}% of Magic ATK, and grants 1 stack of [Tip of the Wave] for 2 rounds.',
    },
    shroudOfFrost: {
      gameKey: 'CounterWave',
      icon: 'UI_SkillIcon_CounterWave',
      name: 'Counterwave',
      level: '10/10',
      type: 'Passive',
      apCost: 0,
      cooldown: 0,
      description:
        'At the start of each round, {30,33,36,39,42,45,48,51,54,57}% chance to gain [Counterwave] for 1 round.',
    },
    freezingGrasp: {
      gameKey: 'FreezingGrasph',
      icon: 'UI_SkillIcon_FreezingGrasph',
      name: 'Freezing Grasp',
      level: '10/10',
      type: 'Skill',
      apCost: 50,
      cooldown: 1,
      damage: {
        type: 'Magic ATK',
        value: '86%',
      },
      description:
        'Perceives the broad current and readies to intervene. Attacks a target within {10.5,11,11.5,12,12.5,13,13.5,14,14.5,15}m. Deals Cold DMG equal to N% of Magic ATK to the target and enemies within a 2m radius. Then gains [World Where Flow Stops] for 2 rounds, enhancing support attacks.',
    },
    frostResonance: {
      gameKey: 'SensingResponseAboutFrost',
      icon: 'UI_SkillIcon_SensingResponseAboutFrost',
      name: 'Frost Resonance',
      level: '10/10',
      type: 'Passive',
      apCost: 0,
      cooldown: 0,
      description:
        "Inflicts [Frost] on enemies hit, lasting for 2 rounds. When an ally attacks an enemy afflicted with [Frost] during their turn, you gain 1 stack of [Presence of Frost]. [Presence of Frost]: Automatically triggers a [Condensed Chill] support attack against either the enemy your ally attacked this turn or a currently targetable enemy. [Lingering Cold]: Harnesses nearby cold to strike the target. Deals {55,61,66,72,77,83,88,94,99,105}% of Magic ATK as Frost DMG.",
    },
    gatheredFrost: {
      gameKey: 'GreatColdWave',
      icon: 'UI_SkillIcon_GreatColdWave',
      name: 'The Coldsnap',
      level: 'Support',
      type: 'Skill',
      apCost: 0,
      cooldown: 0,
      damage: {
        type: 'Magic ATK',
        value: '105%',
      },
      description:
        'When performing a support attack, gain [Chill]. Stacks up to 5 times. When holding 5 stacks of [Frostbite], all stacks are consumed to activate this skill. Summons a raging froststorm, attacking enemies. Deals Cold DMG equal to N% of Magic ATK to enemies within a 9m, 150º cone and inflicts [Slow] for 2Rs. While using this skill, Accuracy temporarily increases by 300%.',
    },
    theColdsnap: {
      gameKey: 'GreatColdWave',
      icon: 'UI_SkillIcon_GreatColdWave',
      name: 'The Coldsnap',
      level: '10/10',
      type: 'Skill',
      apCost: 15,
      cooldown: 0,
      damage: {
        type: 'Magic ATK',
        value: '380%',
      },
      description:
        'When performing a support attack, gain [Chill]. Stacks up to 5 times. When holding 5 stacks of [Frostbite], all stacks are consumed to activate this skill. Summons a raging froststorm, attacking enemies. Deals Cold DMG equal to N% of Magic ATK to enemies within a 9m, 150º cone and inflicts [Slow] for 2Rs. While using this skill, Accuracy temporarily increases by 300%.',
    },
  },

  // Weapon
  weapon: {
    name: "Skadia",
    flavor: "Skadia is a staff modeled after the pure and beautiful forms of ice crystals, once a legendary weapon that shone in the hands of great frost sorcerers. Each blade tip is imbued with a cool and powerful magic, said to possess the miraculous ability to freeze whatever the wielder's gaze touches. However, despite the overwhelming power demonstrated by the frost sorcerers on the battlefield, it is said that Skadia faded into the shadows of history, never achieving the glory of victory solely due to its association with frost magic.",
    type: "Staff",
    rarity: 'EX',
    image: "Weapon_FullIMG_Skathia",
    imageOnR2: true,
    maxLevel: 60,
    stats: {
      "Magic ATK (weapon)": "77",
      "Cold Boost (%)": "+49%",
    },
    uniqueSkills: {
      unique: {
        name: "Frozen Tears",
        type: 'Unique',
        description: "Increases Cold Boost by {20,25,30,35,40}%. Each time an ally attacks during battle, increases own magic ATK by {16,20,24,28,32}% for 1 round. Can stack up to 5 times.",
      },
      signature: {
        name: "Yvonna Signature: Frozen Smile",
        type: 'Signature',
        description: "When successfully attacking with an action other than a response, gains an additional [Chill] effect at the end of the turn.",
      },
    },
    levelStats: {
      "Magic ATK (weapon)": [12.1, 77.0],
      "Cold Boost (%)": [7.7, 49.0],
    },
    exLevels: {
      effects: [
        { name: "Increases Cold Boost", valuesByLevel: "20% / 25% / 30% / 35% / 40%" },
        { name: "Each time an ally attacks during battle, increases own magic ATK", valuesByLevel: "16% / 20% / 24% / 28% / 32%" },
      ],
    },
  },
  heroId: 49,

  rarityStages: {
    'EX': {
      strength: 7,
      technic: 8,
      intelligence: 13,
      vitality: 10,
      agility: 10,
      maxHp: 640,
      meleeAtk: 102,
      rangedAtk: 115,
      magicAtk: 189,
      evade: 128,
      apRecovery: 107,
      startingAp: 138
    },
    'EX 1': {
      strength: 7,
      technic: 8,
      intelligence: 15,
      vitality: 10,
      agility: 10,
      maxHp: 640,
      meleeAtk: 102,
      rangedAtk: 115,
      magicAtk: 217,
      evade: 128,
      apRecovery: 107,
      startingAp: 138
    },
    'EX 2': {
      strength: 7,
      technic: 8,
      intelligence: 15,
      vitality: 11,
      agility: 10,
      maxHp: 704,
      meleeAtk: 102,
      rangedAtk: 115,
      magicAtk: 217,
      evade: 128,
      apRecovery: 107,
      startingAp: 138
    },
    'EX 3': {
      strength: 7,
      technic: 8,
      intelligence: 16,
      vitality: 11,
      agility: 10,
      maxHp: 704,
      meleeAtk: 102,
      rangedAtk: 115,
      magicAtk: 230,
      evade: 128,
      apRecovery: 107,
      startingAp: 138
    },
    'EX 4': {
      strength: 7,
      technic: 8,
      intelligence: 16,
      vitality: 11,
      agility: 11,
      maxHp: 704,
      meleeAtk: 102,
      rangedAtk: 115,
      magicAtk: 230,
      evade: 140,
      apRecovery: 109,
      startingAp: 140
    },
    'EX 5': {
      strength: 7,
      technic: 8,
      intelligence: 16,
      vitality: 12,
      agility: 11,
      maxHp: 768,
      meleeAtk: 102,
      rangedAtk: 115,
      magicAtk: 230,
      evade: 140,
      apRecovery: 109,
      startingAp: 140
    },
    'EX 6': {
      strength: 7,
      technic: 8,
      intelligence: 18,
      vitality: 12,
      agility: 11,
      maxHp: 768,
      meleeAtk: 102,
      rangedAtk: 115,
      magicAtk: 257,
      evade: 140,
      apRecovery: 109,
      startingAp: 140
    },
  },
};

// Validate and sanitize the character data
const validation = validateCharacterData(rawYvonnaData);
if (!validation.isValid) {
  throw new Error(`Character data validation failed: ${validation.errors.join(', ')}`);
}

// Export sanitized character data
export const yvonnaData = sanitizeCharacterData(rawYvonnaData);

// Highlighting terms for this character - optimized to prevent ReDoS attacks
const rawHighlightPatterns = {
  damage: /\b(?:\d{1,3}%\s+of\s+\w{3,15}\s+ATK|\d{1,3}%\s+as\s+\w{3,15}\s+DMG|\w{3,15}\s+DMG)\b/gi,
  effects: /\[([^[\]]{1,150})]/g,
  buffsDebuffs:
    /\b(?:Tranel's\s+Cold-blooded|Tranel's\s+Cold\s+Commander|Hoarfrost|Snowfall|World\s+Where\s+Flow\s+Stops|Frost|Presence\s+of\s+Frost|Gathered\s+Frost|Chill|Slow|Frozen\s+Tears|Frozen\s+Smile|frost\s+storm|support\s+attack|natural\s+flow|religious\s+suspicion|social\s+suspicion|controlling\s+emotions|smile\s+like\s+doll)\b/gi,
  percentages: /\b(\d{1,3}%)\b/g,
  statChanges: /\b(?:reduces?|increases?|decreases?)\s+(?:\w{1,15}\s+){0,5}by\s+(\d{1,3}%?)\b/gi,
  keywords:
    /\b(?:Tranel\s+Republic|Reina|Vlissing|frostmancer|frost\s+magic|natural\s+flow|religious\s+suspicion|social\s+suspicion|noble\s+titles|orphans|dangerous\s+frost\s+spells|fleet\s+attacks|controlling\s+emotions|greet\s+smile|doll|escaping\s+Earth|trust|work\s+openly|light|freezes\s+forward\s+flow|fan-shaped\s+area|perceives\s+vast\s+flow|harnesses\s+nearby\s+cold|frost\s+storm|circular\s+area|support\s+attack\s+target)\b/gi,
  attributes:
    /\b(?:AP|Melee\s+ATK|Ranged\s+ATK|Magic\s+ATK|All\s+DEF|Cold|Slash|Pierce|Crush|Heat|Electric|Immaterial|Poison|SPD|CRIT\s+rate|CRIT\s+DMG|Accuracy|ACC|Evade|HP|Max\s+HP|AP\s+Recovery|Intelligence|Strength|Technic|Vitality|Agility|Cold\s+Boost|Cold\s+DEF|Support\s+Attack\s+DMG|Basic\s+Attack\s+DMG)\b/gi,
};

// Export sanitized highlighting patterns
export const yvonnaHighlighting = sanitizeHighlightPatterns(rawHighlightPatterns);

// SEO metadata
export const yvonnaSEO = {
  title: 'Yvonna - Horizon Walker Character Guide',
  description:
    'Complete guide for Yvonna, an EX rarity Frostmancer character in Horizon Walker. Fleet officer from Tranel Republic with frost magic, support attacks, and cold damage abilities.',
  keywords: [
    'Yvonna',
    'Horizon Walker',
    'EX rarity',
    'mage',
    'support',
    'frostmancer',
    'cold magic',
    'frost',
    'tranel republic',
    'fleet officer',
    'support attack',
    'area control',
    'cold damage',
    'frost storm',
    'team buffer',
    'guide',
    'stats',
    'build',
  ],
};
