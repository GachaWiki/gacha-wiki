// Griselda Character Data - Horizon Walker
// Based on the Zone Nova character data structure
import {
  validateCharacterData,
  sanitizeCharacterData,
  sanitizeHighlightPatterns,
} from '../../../utils/horizon-walker/data-validation.js';

const rawGriseldaData = {
  // Basic Character Information
  name: 'Griselda',
  image: 'Griselda', // Character image filename without extension
  rarity: 'EX', // EX, SS, S, A, B
  cost: 8, // Deployment cost
  tags: [
    'Mage',
    'Magic User',
    'Area Damage',
    'Support',
    'Team Buffer',
    'Arcane Magic',
    'Immaterial Damage',
    'Space Manipulation',
    'High Evasion',
    'AP Support',
    'Healing',
    'Elemental',
  ], // Character role tags

  // Character Stats (Level 60)
  stats: {
    // Basic Stats
    strength: '6',
    technic: '13',
    intelligence: '17',
    vitality: '9',
    agility: '18',

    // Key Stats
    meleeAtk: '76',
    rangedAtk: '166',
    magicAtk: '304',
    maxHp: '576',
    spd: '83',
    startingAp: '119',
    apRecovery: '127',
    accuracy: '102',
    evade: '243',
    critRate: '10',
    critDmg: '150',

    // Attribute Boost
    slashBoost: '0',
    pierceBoost: '0',
    crushBoost: '0',
    heatBoost: '0',
    coldBoost: '0',
    electricBoost: '0',
    immaterialBoost: '4',
    poisonBoost: '4',

    // Attribute Defense
    slashDef: '0',
    pierceDef: '0',
    crushDef: '0',
    heatDef: '20',
    coldDef: '20',
    electricDef: '20',
    immaterialDef: '20',
    poisonDef: '20',
    blockRate: '0',
  },

  // Character Description
  description:
    'The first and most exalted Arcane Elemental, born from the refined power of the Rift and embodying the wishes of all mortals from worlds destroyed.',

  // Weapon Information
  weapon: {
    name: "The Eye of Cosmos",
    flavor: "The Eye of Cosmos represents infinite potential contained within a small arcane orb. When the user grasps the sphere and invokes its miracle, the boundaries of past and future blur, and countless fragments of outcomes emerge through the cracks of reality. The twinkling little stars within the orb are glimpses of destinies yet to change, and this brilliant artifact allows the user to solidify one of them through their choice. Whether it becomes a blessing or a catastrophe is known only to the one who holds the orb.",
    type: "Arcane Orb",
    rarity: 'EX',
    image: "Weapon_FullIMG_ThousandMileVision",
    imageOnR2: true,
    maxLevel: 60,
    stats: {
      "Magic ATK (weapon)": "91",
      "Max HP (%)": "+35%",
    },
    uniqueSkills: {
      unique: {
        name: "The River of Stars",
        type: 'Unique',
        description: "During battle, Magic ATK increases by {40%, 50%, 60%, 70%, 80%} and Crush Boost increases by {20%, 25%, 30%, 35%, 40%}. Each ally's combat skill damage increases by {16%, 20%, 24%, 28%, 32%} during the first turn after the start of the round, and when an ally other than self uses a skill, recovers HP equal to {12%, 15%, 18%, 21%, 24%} of own Magic ATK. Using a skill targeting an ally grants the [Purification] effect.",
      },
      signature: {
        name: "Griselda Signature: The Rendezvous",
        type: 'Signature',
        description: "Once per Round, when using the 'Quantum Singularity' Skill, grants the [Arcane Purge] effect to allies excluding Arcane Elementals.",
        note: "This signature skill only activates when Griselda equips this weapon.",
      },
    },
    levelStats: {
      "Magic ATK (weapon)": [14.3, 91.0],
      "Max HP (%)": [5.5, 35.0],
    },
    exLevels: {
      effects: [
        { name: "During battle, Magic ATK increases", valuesByLevel: "40% / 50% / 60% / 70% / 80%" },
        { name: "And Crush Boost increases", valuesByLevel: "20% / 25% / 30% / 35% / 40%" },
        { name: "Each ally's combat skill damage increases", valuesByLevel: "16% / 20% / 24% / 28% / 32%" },
        { name: "... the first turn after the start of the round, and when an ally other than self uses a skill, recovers HP equal", valuesByLevel: "12% / 15% / 18% / 21% / 24%" },
      ],
    },
  },

  // Character Profile
  profile: {
    age: 'Unknown',
    racial: 'Arcane Elemental',
    homeland: 'Unknown',
    height: '184cm',
    birthday: 'Unknown',
    bwhRatio: '111(K)-70-120',
  },

  // Character Story
  story:
    'On some planets, the refined power of the Rift is referred to as "Arcane." And from this arcane power, embodying the wishes of all mortals from worlds destroyed by the Rift, a spiritual being called an "Arcane Elemental" sometimes comes into existence. Among them, Griselda was the first arcane elemental and remains the most exalted of all grand elementals. Nothing is known about where or when Griselda was born on any planet. One moment she was in Noctis Nebula, and the next, she was on Earth.\\n\\nEven on Earth, she used her immense mental power to help mortals. Earthlings cheered her on, and she responded to their hopes, diligently tearing Abominations to shreds. At some point, however, she began to think. Perhaps it was all the media created by culturally advanced humans that had led her to an epiphany. She wondered what the meaning of her existence was, and if the disappearance of the Rift would strip her of her purpose. She became deeply introspective, contemplating her own existence.',

  // Unique Traits
  uniqueTraits: {
    limitlessWillpower: {
      name: 'Limitless Willpower',
      description: 'Formation Cost +2, Intelligence 2, Agility 1, Vitality 1',
    },
    entangledThreads: {
      name: 'Entangled Threads',
      description:
        'Activate the level 1 passive skill [Dual Entanglement]. [Dual Entanglement]: The combat skill DMG of allies, excluding yourself, increases by 24%, and the basic attack DMG increases by 4%. When allies excluding self use a combat skill, they will gain 5 AP at the start of the next round.',
    },
    elementalOfMagic: {
      name: 'Elemental of Magic',
      description: 'Magic ATK 20%, Max HP -10%',
    },
    interested: {
      name: 'Interested',
      description: 'Interested in the Chosen Human. Unlocks at Gift Affection Level 5: becomes active after reaching 2,000 affection points through gift-giving.',
    },
  },

  // Skills and Passive
  skills: {
    arcaneExplosion: {
      gameKey: 'ArcaneExplosion',
      icon: 'UI_SkillIcon_ArcaneBullet',
      name: 'Arcane Explosion',
      level: '10/10',
      type: 'Skill',
      apCost: 60,
      cooldown: 0,
      damage: {
        type: 'Magic ATK',
        value: '57%',
      },
      description:
        'Releases arcane energy, causing a massive explosion. Deals Immaterial DMG equal to N% of Magic ATK to enemies within a 3m Circular Range at the designated location, and Additional Crush DMG equal to {30,33,36,39,42,45,48,51,54,57}% of Magic ATK. When attacking with this skill, temporarily increases ACC by 100%.',
    },
    arcanePurge: {
      gameKey: 'ArcaneBaptism',
      icon: 'UI_SkillIcon_ArcaneBaptism',
      name: 'Arcane Purge',
      level: '10/10',
      type: 'Passive',
      apCost: 0,
      cooldown: 0,
      description:
        'At the start of the round, grants the [Arcane Purge] effect to allies except Arcane Elementals. When the [Arcane Purge] effect expires, the Arcane Elemental on the battlefield gains 1 stack of [Pure Energy].',
    },
    undefinedSpace: {
      gameKey: 'UncertainSpace',
      icon: 'UI_SkillIcon_UncertainSpace',
      name: 'Undefined Space',
      level: '10/10',
      type: 'Skill',
      apCost: 47,
      cooldown: 2,
      description:
        "Bends space with overwhelming arcane power. Increases each ally's SPD by {100,110,120,130,140,150,160,170,180,190}% of the Queen of Arcane Elemental's Base AP Recovery until the end of their turn. Creates a [Undefined Space] zone with an 8m radius at the designated location for 3R. Allies within the [Undefined Space] zone recover a portion of the AP spent on movement, while enemies are periodically pulled toward its center.",
    },
    certainFortune: {
      gameKey: 'DeterminedLuck',
      icon: 'UI_SkillIcon_DeterminedLuck',
      name: 'Certain Fortune',
      level: '10/10',
      type: 'Passive',
      apCost: 0,
      cooldown: 0,
      description:
        "On hit, grants all allies a [Banish Misfortune] shield for 1 round (does not stack), and restores HP to allies within [Undefined Space] equal to {20,22,24,26,28,30,32,34,36,38}% of the Arcane Elemental’s Max HP. The lower the target’s current HP, the more HP is restored - up to an additional 40%.",
    },
    quantumSingularity: {
      gameKey: 'QuantumSingularity',
      icon: 'UI_SkillIcon_QuantumSingularity',
      name: 'Quantum Singularity',
      level: '10/10',
      type: 'Skill',
      apCost: 45,
      cooldown: 0,
      damage: {
        type: 'Magic ATK',
        value: '190%',
      },
      description:
        "Can be activated by consuming 3 stacks of [Pure Energy]. Unleashes overwhelming arcane force to collapse space. After use, reduces the caster's AP Recovery by 20 for 1R. Deals Immaterial DMG equal to Magic ATK × N% and Additional Crush DMG equal to {100,110,120,130,140,150,160,170,180,190}% of Magic ATK to enemies within a 6m radius at the target location. This Additional Crush DMG increases based on the target’s missing HP, up to 10×. While using this skill, ACC is temporarily increased by 300%.",
    },
    reversalOfCausality: {
      gameKey: 'ReversedCausality',
      icon: 'UI_SkillIcon_ReversedCausality',
      name: 'Reversal of Causality',
      level: '10/10',
      type: 'Passive',
      apCost: 0,
      cooldown: 0,
      description:
        "If an ally with the [Arcane Purge] effect attacks and at least one target is struck with a Weak Point hit, their Melee and Ranged ATK increase by {100,110,120,130,140,150,160,170,180,190}% of the Queen of Arcane Elemental’s Magic ATK for the rest of that turn. At the end of that turn, the [Arcane Purge] effect is removed.",
    },
  },
  heroId: 8,

  rarityStages: {
    'EX': {
      strength: 6,
      technic: 9,
      intelligence: 17,
      vitality: 9,
      agility: 16,
      maxHp: 576,
      meleeAtk: 76,
      rangedAtk: 115,
      magicAtk: 304,
      evade: 217,
      apRecovery: 122,
      startingAp: 114
    },
    'EX 1': {
      strength: 6,
      technic: 10,
      intelligence: 17,
      vitality: 9,
      agility: 16,
      maxHp: 576,
      meleeAtk: 76,
      rangedAtk: 128,
      magicAtk: 304,
      evade: 217,
      apRecovery: 122,
      startingAp: 114
    },
    'EX 2': {
      strength: 6,
      technic: 11,
      intelligence: 17,
      vitality: 9,
      agility: 16,
      maxHp: 576,
      meleeAtk: 76,
      rangedAtk: 140,
      magicAtk: 304,
      evade: 217,
      apRecovery: 122,
      startingAp: 114
    },
    'EX 3': {
      strength: 6,
      technic: 11,
      intelligence: 17,
      vitality: 9,
      agility: 17,
      maxHp: 576,
      meleeAtk: 76,
      rangedAtk: 140,
      magicAtk: 304,
      evade: 230,
      apRecovery: 125,
      startingAp: 117
    },
    'EX 4': {
      strength: 6,
      technic: 12,
      intelligence: 17,
      vitality: 9,
      agility: 17,
      maxHp: 576,
      meleeAtk: 76,
      rangedAtk: 153,
      magicAtk: 304,
      evade: 230,
      apRecovery: 125,
      startingAp: 117
    },
    'EX 5': {
      strength: 6,
      technic: 12,
      intelligence: 17,
      vitality: 9,
      agility: 18,
      maxHp: 576,
      meleeAtk: 76,
      rangedAtk: 153,
      magicAtk: 304,
      evade: 243,
      apRecovery: 127,
      startingAp: 119
    },
    'EX 6': {
      strength: 6,
      technic: 13,
      intelligence: 17,
      vitality: 9,
      agility: 18,
      maxHp: 576,
      meleeAtk: 76,
      rangedAtk: 166,
      magicAtk: 304,
      evade: 243,
      apRecovery: 127,
      startingAp: 119
    },
  },
};

// Validate and sanitize the character data
const validation = validateCharacterData(rawGriseldaData);
if (!validation.isValid) {
  throw new Error(`Character data validation failed: ${validation.errors.join(', ')}`);
}

// Export sanitized character data
export const griseldaData = sanitizeCharacterData(rawGriseldaData);

// Highlighting terms for this character - optimized to prevent ReDoS attacks
const rawHighlightPatterns = {
  damage: /\b(?:\d{1,3}%\s+of\s+\w{3,15}\s+ATK|\d{1,3}%\s+as\s+\w{3,15}\s+DMG|\w{3,15}\s+DMG)\b/gi,
  effects: /\[([^[\]]{1,150})]/g,
  buffsDebuffs:
    /\b(?:Limitless\s+Willpower|Entangled\s+Threads|Dual\s+Entanglement|Elemental\s+of\s+Magic|Arcane\s+Purge|Pure\s+Energy|Undefined\s+Space|Uncertain\s+Space|Banish\s+Misfortune|Purification|The\s+River\s+of\s+Stars|The\s+Rendezvous|shield|massive\s+explosion|space\s+manipulation|periodically\s+pulled)\b/gi,
  percentages: /\b(\d{1,3}%)(?:\s*×\s*\d+)?/g,
  statChanges:
    /\b(?:reduces?|increases?|decreases?|grants?|recovers?|restores?)\s+(?:\w{1,15}\s+){0,5}by\s+(\d{1,3}%?|\d+×?)\b/gi,
  keywords:
    /\b(?:temporarily|overwhelming|arcane\s+power|elemental|spiritual\s+being|grand\s+elementals|Noctis\s+Nebula|Abominations|introspective|contemplating|chosen\s+human|weak\s+point\s+hit|missing\s+HP|combat\s+skill|basic\s+attack|formation\s+cost)\b/gi,
  attributes:
    /\b(?:AP|Magic\s+ATK|Melee\s+ATK|Ranged\s+ATK|Immaterial|Crush|Physical|Slash|Pierce|Heat|Cold|Electric|Poison|SPD|ACC|Max\s+HP|HP|Intelligence|Agility|Vitality|AP\s+Recovery|Crush\s+Boost)\b/gi,
};

// Export sanitized highlighting patterns
export const griseldaHighlighting = sanitizeHighlightPatterns(rawHighlightPatterns);

// SEO metadata
export const griseldaSEO = {
  title: 'Griselda - Horizon Walker Character Guide',
  description:
    'Complete guide for Griselda, an EX rarity Mage character in Horizon Walker. The first and most exalted Arcane Elemental with space manipulation and powerful support abilities.',
  keywords: [
    'Griselda',
    'Horizon Walker',
    'EX rarity',
    'mage',
    'arcane elemental',
    'magic user',
    'area damage',
    'support',
    'space manipulation',
    'team buffer',
    'immaterial damage',
    'the eye of cosmos',
    'guide',
    'stats',
    'build',
  ],
};
