// Min Eun-sol Character Data - Horizon Walker
// Based on the Zone Nova character data structure
import {
  validateCharacterData,
  sanitizeCharacterData,
  sanitizeHighlightPatterns,
} from '../../../utils/horizon-walker/data-validation.js';

const rawMinEunSolData = {
  // Basic Character Information
  name: 'Min Eun-sol',
  image: 'Min_Eun_sol', // Character image filename without extension
  rarity: 'A', // EX, SS, S, A, B
  cost: 6, // Deployment cost
  tags: [
    'Support',
    'Magic User',
    'Debuffer',
    'Shield Provider',
    'AP Manipulation',
    'Immaterial Damage',
  ], // Character role tags

  // Character Stats (Level 60)
  stats: {
    // Basic Stats
    strength: '5',
    technic: '6',
    intelligence: '23',
    vitality: '15',
    agility: '7',

    // Key Stats
    meleeAtk: '64',
    rangedAtk: '76',
    magicAtk: '294',
    maxHp: '960',
    spd: '79',
    startingAp: '115',
    apRecovery: '101',
    accuracy: '102',
    evade: '89',
    critRate: '10',
    critDmg: '148',

    // Attribute Boost
    slashBoost: '0',
    pierceBoost: '0',
    crushBoost: '0',
    heatBoost: '0',
    coldBoost: '0',
    electricBoost: '0',
    immaterialBoost: '0',
    poisonBoost: '0',

    // Attribute Defense
    slashDef: '0',
    pierceDef: '0',
    crushDef: '0',
    heatDef: '40',
    coldDef: '40',
    electricDef: '40',
    immaterialDef: '0',
    poisonDef: '0',
    blockRate: '0',
  },

  // Character Description
  description:
    'A talented support specialist who excels at healing and magical assistance in battle.',

  // Weapon Information
  weapon: {
    name: "The Black Idol",
    flavor: "This bundle is made from someone's body hair. While it appears ordinary on the surface, it is imbued with powerful divine energy. The thick, sturdy hair symbolizes the owner's health and vitality, and it is said to have the ability to significantly amplify the user's mana in response to their faith and fervor. Originally, this relic was collected by a fairy from the Bureau of Rift Management for the purpose of sale, but it ultimately found its way into the hands of someone who sought and desired it most fervently.",
    type: "Mana Shard",
    rarity: 'EX',
    image: "Weapon_FullIMG_BlackIdol",
    imageOnR2: true,
    maxLevel: 60,
    stats: {
      "Magic ATK (weapon)": "77",
      "AP Recovery (%)": "+19.6%",
    },
    uniqueSkills: {
      unique: {
        name: "Dark Guardianship",
        type: 'Unique',
        description: "During battle, increases Immaterial Boost by {10,20,30,40,50}%. During battle, increases AP Recovery by {10,20,30,40,50}. At the start of each round, grants all allies Shields equal to {10,20,30,40,50}% of Magic ATK.",
      },
      signature: {
        name: "Min Eun-sol Signature: Black Pulse",
        type: 'Signature',
        description: "From the start to the end of any unit's turn, increases Min Eun-sol's Magic ATK by 100% of the combined Shield values of all allies. At the end of your turn, deals Fixed DMG to allies with Shields equal to their respective Shield values.",
        note: "This signature skill only activates when Min Eun-sol equips this weapon.",
      },
    },
    levelStats: {
      "Magic ATK (weapon)": [12.1, 77.0],
      "AP Recovery (%)": [3.08, 19.6],
    },
    exLevels: {
      effects: [
        { name: "During battle, increases Immaterial Boost", valuesByLevel: "10% / 20% / 30% / 40% / 50%" },
        { name: "During battle, increases AP Recovery", valuesByLevel: "10 / 20 / 30 / 40 / 50" },
        { name: "At the start of each round, grants all allies Shields equal to", valuesByLevel: "10% / 20% / 30% / 40% / 50% of Magic ATK" },
      ],
    },
  },

  // Character Profile
  profile: {
    age: '21',
    racial: 'Human (Earth)',
    homeland: 'East Asia Federation, Seoul',
    height: '158cm',
    birthday: 'January 20th',
    bwhRatio: '72(C)-51-87',
  },

  // Character Story
  story:
    'Now forgotten by everyone, Eun-sol was one of the victims aboard the ship where the Chosen Human first awakened. She was targeted by the Dark Entity, and the Chosen Human gambled with his life to protect her. Eun-sol remembers that sacrifice, and after pondering how she might help the Chosen Human, she made a selfless but dangerous choice.',

  // Unique Traits
  uniqueTraits: {
    wholehearted: {
      name: 'Wholehearted',
      description:
        'Unlocks the Lv. 1 passive skill [Wholehearted]. [Wholehearted]: Her eyes are fixed solely on the Human God in blind devotion. When deployed alongside the Human God, increases Crit Rate by 100% and Magic ATK by 150%.',
    },
    mentalBulwark: {
      name: 'The Sacrifice Unleashed',
      description:
        "When the Human God dies, Min Eun-sol's mind collapses, allowing demonic power to take control of her body After the Human God's death, performs an Additional Response using 'Breaking Point'.Using 'Breaking Point' grants [Mental Breakdown]. [Mental Breakdown]: For 5 turns, HP cannot fall below 1, AP is fixed at 1000, and Magic ATK, Crit Rate, and Crit DMG increase by 300%. While this effect is active, the Human God cannot issue commands, and Min Eun-sol fights on her own. Performs an Additional Response using 'The Gaze of the Dark King' Dies instantly when [Mental Breakdown] ends.",
    },
    human: {
      name: 'Human',
      description: 'Technic 1 AP Recovery 4%',
    },
    interested: {
      name: 'Interested',
      description: 'Interested in the Chosen Human. Unlocks at Gift Affection Level 5: becomes active after reaching 2,000 affection points through gift-giving.',
    },
  },

  // Skills and Passive
  skills: {
    mentalShock: {
      gameKey: 'MentalShock',
      icon: 'UI_SkillIcon_MentalShock',
      name: 'Mental Shock',
      level: '10/10',
      type: 'Skill',
      apCost: 60,
      cooldown: 0,
      damage: {
        type: 'Magic ATK',
        value: '95%',
      },
      description:
        "Shocks the enemy's mind with an unblockable attack.Deals Immaterial DMG equal to N% of Magic ATK.",
    },
    kingsOffering: {
      gameKey: 'KingsOffering',
      icon: 'UI_SkillIcon_KingsOffering',
      name: "King's Offering",
      level: '10/10',
      type: 'Passive',
      apCost: 0,
      cooldown: 0,
      description:
        "“This creature is the offering of the Dark King, and none shall covet it.” At the start of each round, increases the Human God's All ATK and Immaterial Boost by {100,110,120,130,140,150,160,170,180,190}% for 1R. From the start to the end of any unit's turn, increases Min Eun-sol's Magic ATK by the sum of the Human God's ATK stats.",
    },
    devourWill: {
      gameKey: 'LifeWillEater',
      icon: 'UI_SkillIcon_LifeWillEater',
      name: 'Devour Will',
      level: '10/10',
      type: 'Skill',
      apCost: 30,
      cooldown: 1,
      damage: {
        type: 'Magic ATK',
        value: '57%',
      },
      description:
        "The Dark King's power devours the enemy's will to survive.Deals Immaterial DMG equal to N% of Magic ATK to the enemy and applies [Loss of Will] for 1R. - [Loss of Will]: Reduces AP by 5 and prevents Evades and Counterattacks.",
    },
    kingsFavor: {
      gameKey: 'KingsConcern',
      icon: 'UI_SkillIcon_KingsConcern',
      name: "King's Favor",
      level: '10/10',
      type: 'Passive',
      apCost: 0,
      cooldown: 0,
      description:
        'From the start to the end of any unit\'s turn, increases Final DMG by {10,20,30,40,50,60,70,80,90,100}% of AP Recovery. This effect reaches its maximum at 300 AP Recovery.',
    },
    kingsWrath: {
      gameKey: 'KingsAnger',
      icon: 'UI_SkillIcon_KingsAnger',
      name: "The Gaze of the Dark King",
      level: '10/10',
      type: 'Skill',
      apCost: 90,
      cooldown: 3,
      damage: {
        type: 'Magic ATK',
        value: '380%',
      },
      description:
        "A mysterious gaze watches, its owner unknown. Deals Immaterial DMG equal to N% of Magic ATK to the enemy.",
    },
    breakingPoint: {
      gameKey: 'SelfCollapse',
      icon: 'UI_SkillIcon_KingsConcern',
      name: 'Breaking Point',
      level: '1/1',
      type: 'Passive',
      apCost: 0,
      cooldown: 0,
      description:
        "[Mental Breakdown]: For 5 turns, HP cannot fall below 1, AP is fixed at 1000, and Magic ATK, Crit Rate, and Crit DMG increase by 300%. While this effect is active, the Human God cannot issue commands, and Min Eun-sol fights on her own.",
    },
  },
  heroId: 2,

  rarityStages: {
    'EX': {
      strength: 5,
      technic: 6,
      intelligence: 16,
      vitality: 14,
      agility: 6,
      maxHp: 896,
      meleeAtk: 64,
      rangedAtk: 76,
      magicAtk: 204,
      evade: 76,
      apRecovery: 98,
      startingAp: 112
    },
    'EX 1': {
      strength: 5,
      technic: 6,
      intelligence: 18,
      vitality: 14,
      agility: 6,
      maxHp: 896,
      meleeAtk: 64,
      rangedAtk: 76,
      magicAtk: 230,
      evade: 76,
      apRecovery: 98,
      startingAp: 112
    },
    'EX 2': {
      strength: 5,
      technic: 6,
      intelligence: 19,
      vitality: 14,
      agility: 6,
      maxHp: 896,
      meleeAtk: 64,
      rangedAtk: 76,
      magicAtk: 243,
      evade: 76,
      apRecovery: 98,
      startingAp: 112
    },
    'EX 3': {
      strength: 5,
      technic: 6,
      intelligence: 19,
      vitality: 14,
      agility: 7,
      maxHp: 896,
      meleeAtk: 64,
      rangedAtk: 76,
      magicAtk: 243,
      evade: 89,
      apRecovery: 101,
      startingAp: 115
    },
    'EX 4': {
      strength: 5,
      technic: 6,
      intelligence: 19,
      vitality: 15,
      agility: 7,
      maxHp: 960,
      meleeAtk: 64,
      rangedAtk: 76,
      magicAtk: 243,
      evade: 89,
      apRecovery: 101,
      startingAp: 115
    },
    'EX 5': {
      strength: 5,
      technic: 6,
      intelligence: 21,
      vitality: 15,
      agility: 7,
      maxHp: 960,
      meleeAtk: 64,
      rangedAtk: 76,
      magicAtk: 268,
      evade: 89,
      apRecovery: 101,
      startingAp: 115
    },
    'EX 6': {
      strength: 5,
      technic: 6,
      intelligence: 23,
      vitality: 15,
      agility: 7,
      maxHp: 960,
      meleeAtk: 64,
      rangedAtk: 76,
      magicAtk: 294,
      evade: 89,
      apRecovery: 101,
      startingAp: 115
    },
  },
};

// Validate and sanitize the character data
const validation = validateCharacterData(rawMinEunSolData);
if (!validation.isValid) {
  throw new Error(`Character data validation failed: ${validation.errors.join(', ')}`);
}

// Export sanitized character data
export const minEunSolData = sanitizeCharacterData(rawMinEunSolData);

// Highlighting terms for this character - optimized to prevent ReDoS attacks
const rawHighlightPatterns = {
  damage: /\b(?:\d{1,3}%\s+of\s+\w{3,15}\s+ATK|\d{1,3}%\s+as\s+\w{3,15}\s+DMG|\w{3,15}\s+DMG)\b/gi,
  effects: /\[([^[\]]{1,150})\]/g,
  buffsDebuffs:
    /\b(?:Loss\s+of\s+Will|Mental\s+Breakdown|Breaking\s+Point|The\s+Gaze\s+of\s+the\s+Dark\s+King|Wholehearted|King's\s+Favor|Taunt|Weak\s+Point\s+Attack|Counterattack|shield|critical\s+hit)\b/gi,
  percentages: /\b(\d{1,3}%)\b/g,
  statChanges: /\b(?:reduces?|increases?|decreases?)\s+(?:\w{1,15}\s+){0,5}by\s+(\d{1,3}%?)\b/gi,
  keywords: /\b(?:unblockable|Human\s+God|blind\s+devotion|Mental\s+Breakdown)\b/gi,
  attributes:
    /\b(?:AP|Magic\s+ATK|Immaterial|Physical|Slash|Pierce|Crush|Heat|Cold|Electric|Poison|Evasion|ATK|AP\s+recovery|all\s+ATK|DEF|Technic|max\s+HP|HP)\b/gi,
};

// Export sanitized highlighting patterns
export const minEunSolHighlighting = sanitizeHighlightPatterns(rawHighlightPatterns);

// SEO metadata
export const minEunSolSEO = {
  title: 'Min Eun-sol - Horizon Walker Character Guide',
  description:
    'Complete guide for Min Eun-sol, an A rarity Support character in Horizon Walker. Includes detailed skills, stats, weapon information, and character lore.',
  keywords: [
    'Min Eun-sol',
    'Horizon Walker',
    'A rarity',
    'support',
    'healer',
    'magic user',
    'guide',
    'stats',
    'build',
  ],
};
