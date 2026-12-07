// Korabi Character Data - Horizon Walker
// Based on the Zone Nova character data structure
import {
  validateCharacterData,
  sanitizeCharacterData,
  sanitizeHighlightPatterns,
} from '../../../utils/horizon-walker/data-validation.js';

const rawKorabiData = {
  // Basic Character Information
  name: 'Korabi',
  image: 'Korabi', // Character image filename without extension
  rarity: 'EX', // EX, SS, S, A, B
  cost: 4, // Deployment cost
  tags: [
    'Mage',
    'Support',
    'Blood Magic',
    'Magic User',
    'Healing',
    'Debuffer',
    'Team Buffer',
    'Area Damage',
    'Slash Damage',
    'Support Counter',
    'Kesak',
    'Human',
    'Vanguard',
    'Rift Nations',
    'High Intelligence',
    'Blood Manipulation',
    'Curse Magic',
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
    meleeAtk: '89',
    rangedAtk: '102',
    magicAtk: '192',
    maxHp: '912',
    spd: '89',
    startingAp: '128',
    apRecovery: '112',
    accuracy: '102',
    evade: '140',
    critRate: '10',
    critDmg: '150',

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
    heatDef: '0',
    coldDef: '0',
    electricDef: '0',
    immaterialDef: '0',
    poisonDef: '0',
    blockRate: '0',
  },

  // Character Description
  description:
    'A timid Kesak mage who gained blood manipulation powers from an ancient relic mask, serving as a Vanguard under the Human God with hopes of changing her people.',

  // Weapon Information
  weapon: {
    name: "Red Pudding",
    flavor: "The ancient Kesak once used this medical device to preserve life, but their unworthy descendants focused less on saving lives and more on war. Originally designed as a premier blood-synthesis and transfusion instrument for the critically wounded, its true purpose is all but forgotten in the modern age. Few Kesak now remember it as anything other than a weapon. Yet in the hands of one attuned to the flow of life, this staff may reveal its true power once more.",
    type: "Staff",
    rarity: 'EX',
    image: "Weapon_FullIMG_Staff_ForKorabi",
    imageOnR2: true,
    maxLevel: 60,
    stats: {
      "Magic ATK (weapon)": "84",
      "Slash Boost (%)": "+42%",
    },
    uniqueSkills: {
      unique: {
        name: "Painborne Bloom",
        type: 'Unique',
        description: "Magic ATK increases by {20,25,30,35,40}% during battle. Enemies hit by your attacks are afflicted with [Pulse of the Rift] for 2 rounds. [Pulse of the Rift]: SPD increases by 32% and Physical DEF decreases by {240,300,360,420,480}.",
      },
      signature: {
        name: "Korabi Signature: Blooming Bloodlust",
        type: 'Signature',
        description: "During combat, Additional Response triggered by the skill Timid, Yet Explosive! always activates at 100% chance. The [Burning Desire] effect granted by the skill Blood Pact increases the target ally's Slash Boost and Crush Boost by 50% of your Base Slash Boost, and increases their Melee ATK and Ranged ATK by 15% of your Base Magic ATK. Slash Boost and Crush Boost gained this way cannot exceed 30%. When using the skill Whirlwind of Bloodlust, removes Weak Points from all allies for 2 rounds.",
        note: "This signature skill only activates when Korabi equips this weapon.",
      },
    },
    levelStats: {
      "Magic ATK (weapon)": [13.2, 84.0],
      "Slash Boost (%)": [6.6, 42.0],
    },
    exLevels: {
      effects: [
        { name: "Magic ATK increases", valuesByLevel: "20% / 25% / 30% / 35% / 40%" },
        { name: "[Pulse of the Rift]: SPD increases by 32% and Physical DEF decreases", valuesByLevel: "240 / 300 / 360 / 420 / 480" },
      ],
    },
  },

  // Character Profile
  profile: {
    age: '29',
    racial: 'Human (Kesak)',
    homeland: 'Bel-Lamori',
    height: '179cm',
    birthday: 'December 29',
    bwhRatio: '93(H)-55-105',
  },

  // Character Story
  story:
    'From childhood, Korabi was timid - an unforgivable flaw among the brutish Kesak. Because of this, she was ostracized by her kin, spending most of her time on the fringes of ruined sites. One day, a fatal fall nearly killed her. She was saved by an ancient relic mask of her ancestors, which granted her the ability to manipulate blood. This power drastically boosted her intelligence, but also widened the rift between her and the rest of the Kesak. Eventually, she left Bel-Lamori alone, catching the eye of the Rift Nations. She became a Vanguard under the Human God, carrying a faint hope that perhaps she might one day change her foolish kin.',

  // Unique Traits
  uniqueTraits: {
    timidYetExplosive: {
      name: 'Timid, Yet Explosive!',
      description:
        'Activates the Level 1 passive skill [Timid, Yet Explosive!]. [Timid, Yet Explosive!]: All DEF increases by 60 during battle. At the start of each Wave, the cooldown of Wave of Blood is reset. When an ally performs a Counter, there is a 30% chance to perform a Support Counter. During a Support Counter, Magic ATK increases by 30% and Crit Rate increases by 100% until the end of the turn. After a Support Counter, there is a 30% chance to trigger an Additional Response. During an Additional Response, Magic ATK increases by 80%, Basic ATK DMG increases by 20%, and Crit DMG increases by 160% until the end of the turn.',
    },
    decidedlyAboveAverage: {
      name: 'Decidedly Above Average',
      description: 'Formation Cost -1, Intelligence +1, Vitality -4',
    },
    kesak: {
      name: 'Kesak',
      description: 'Intelligence -4, Vitality +7',
    },
    interested: {
      name: 'Interested',
      description: 'Interested in the Chosen Human. Unlocks at Gift Affection Level 5: becomes active after reaching 2,000 affection points through gift-giving.',
    },
  },

  // Skills and Passive
  skills: {
    sharpWave: {
      gameKey: 'SharpWave',
      icon: 'UI_SkillIcon_SharpWave',
      name: 'Sharp Wave',
      level: '10/10',
      type: 'Skill',
      apCost: 45,
      cooldown: 0,
      damage: {
        type: 'Magic ATK',
        value: '114%',
      },
      description:
        'Targets an enemy and unleashes blades of water in a 25º, 7m cone. Deals Slash DMG equal to N% of Magic ATK, restores HP to allies along the path by {20,22,24,26,28,30,32,34,36,38}% of Magic ATK, and grants 1 stack of [Tip of the Wave] for 2 rounds.',
    },
    counterwave: {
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
    bloodPact: {
      gameKey: 'BloodContract',
      icon: 'UI_SkillIcon_BloodContract',
      name: 'Blood Pact',
      level: '10/10',
      type: 'Skill',
      apCost: 30,
      cooldown: 2,
      description:
        "Strengthens the pulse of blood, breathing in new vitality. Grants the targeted ally [Burning Desire] for 2R.",
    },
    crimsonCurse: {
      gameKey: 'BloodCurse',
      icon: 'UI_SkillIcon_BloodCurse',
      name: 'Crimson Curse',
      level: '10/10',
      type: 'Passive',
      apCost: 0,
      cooldown: 0,
      description:
        'Breathes a crimson curse that spreads with every wound. Healing Output increases by {33,36,39,42,45,48,51,54,57,60}%. Enemies hit by your attacks are afflicted with [Blood Plague], making them more vulnerable to damage. Vulnerability further increases if your Vitality is above 13.',
    },
    waveOfBlood: {
      gameKey: 'WaveOfBlood',
      icon: 'UI_SkillIcon_WaveOfBlood',
      name: 'Wave of Blood',
      level: '10/10',
      type: 'Skill',
      apCost: 75,
      cooldown: 2,
      damage: {
        type: 'Magic ATK',
        value: '228%',
      },
      description:
        'When using the skill Blood Pact, this skill becomes active for 2 rounds. Unleashes a surging wave of blood that overturns the flow. Deals Slash DMG equal to N% of Magic ATK to enemies within a 4m radius around the targeted location. Enemies hit are afflicted with [Blood Frenzy] for 2 rounds. This skill cannot trigger a Weak Point attack, but temporarily increases Accuracy by 300%.',
    },
    whirlwindOfBloodlust: {
      gameKey: 'CycloneOfVitality',
      icon: 'UI_SkillIcon_CycloneOfVitality',
      name: 'Whirlwind of Bloodlust',
      level: '10/10',
      type: 'Skill',
      apCost: 60,
      cooldown: 1,
      damage: {
        type: 'Magic ATK',
        value: '114%',
      },
      description:
        'When an ally is hit or attacks an enemy, gain 1 stack of [Bloodlust]. This skill can be used while holding 5 or more stacks. Unleashes a Whirlwind of Bloodlust to strike enemies. Deals Slash DMG equal to N% of Magic ATK to enemies within a 3m radius around the targeted location and slightly pulls them toward the center. This skill cannot trigger a Weak Point attack, but temporarily increases Accuracy by 300%.',
    },
  },
  heroId: 56,

  rarityStages: {
    'EX': {
      strength: 7,
      technic: 8,
      intelligence: 13,
      vitality: 10,
      agility: 10,
      maxHp: 790,
      meleeAtk: 89,
      rangedAtk: 102,
      magicAtk: 128,
      evade: 128,
      apRecovery: 110,
      startingAp: 126
    },
    'EX 1': {
      strength: 7,
      technic: 8,
      intelligence: 15,
      vitality: 10,
      agility: 10,
      maxHp: 790,
      meleeAtk: 89,
      rangedAtk: 102,
      magicAtk: 153,
      evade: 128,
      apRecovery: 110,
      startingAp: 126
    },
    'EX 2': {
      strength: 7,
      technic: 8,
      intelligence: 15,
      vitality: 11,
      agility: 10,
      maxHp: 851,
      meleeAtk: 89,
      rangedAtk: 102,
      magicAtk: 153,
      evade: 128,
      apRecovery: 110,
      startingAp: 126
    },
    'EX 3': {
      strength: 7,
      technic: 8,
      intelligence: 16,
      vitality: 11,
      agility: 10,
      maxHp: 851,
      meleeAtk: 89,
      rangedAtk: 102,
      magicAtk: 166,
      evade: 128,
      apRecovery: 110,
      startingAp: 126
    },
    'EX 4': {
      strength: 7,
      technic: 8,
      intelligence: 16,
      vitality: 11,
      agility: 11,
      maxHp: 851,
      meleeAtk: 89,
      rangedAtk: 102,
      magicAtk: 166,
      evade: 140,
      apRecovery: 112,
      startingAp: 128
    },
    'EX 5': {
      strength: 7,
      technic: 8,
      intelligence: 16,
      vitality: 12,
      agility: 11,
      maxHp: 912,
      meleeAtk: 89,
      rangedAtk: 102,
      magicAtk: 166,
      evade: 140,
      apRecovery: 112,
      startingAp: 128
    },
    'EX 6': {
      strength: 7,
      technic: 8,
      intelligence: 18,
      vitality: 12,
      agility: 11,
      maxHp: 912,
      meleeAtk: 89,
      rangedAtk: 102,
      magicAtk: 192,
      evade: 140,
      apRecovery: 112,
      startingAp: 128
    },
  },
};

// Validate and sanitize the character data
const validation = validateCharacterData(rawKorabiData);
if (!validation.isValid) {
  throw new Error(`Character data validation failed: ${validation.errors.join(', ')}`);
}

// Export sanitized character data
export const korabiData = sanitizeCharacterData(rawKorabiData);

// Highlighting terms for this character - optimized to prevent ReDoS attacks
const rawHighlightPatterns = {
  damage: /\b(?:\d{1,3}%\s+of\s+\w{3,15}\s+ATK|\d{1,3}%\s+as\s+\w{3,15}\s+DMG|\w{3,15}\s+DMG)\b/gi,
  effects: /\[([^[\]]{1,150})\]/g,
  buffsDebuffs:
    /\b(?:Timid,\s+Yet\s+Explosive!|Decidedly\s+Above\s+Average|Kesak|Interested|Tip\s+of\s+the\s+Wave|Counterwave|Burning\s+Desire|Blood\s+Plague|Blood\s+Frenzy|Bloodlust|Painborne\s+Bloom|Blooming\s+Bloodlust|Pulse\s+of\s+the\s+Rift|Support\s+Counter|Additional\s+Response|Weak\s+Point|Aggro\s+Adjustment|blood\s+manipulation|curse\s+magic|healing\s+output|vulnerability)\b/gi,
  percentages: /\b(\d{1,3}%)\b/g,
  statChanges: /\b(?:reduces?|increases?|decreases?)\s+(?:\w{1,15}\s+){0,5}by\s+(\d{1,3}%?)\b/gi,
  keywords:
    /\b(?:afflicted|immunity|stacks?|temporarily|triggered|activated|grants?|removes?|Kesak|Bel-Lamori|Rift\s+Nations|Vanguard|Human\s+God|ancient\s+relic\s+mask|blood\s+manipulation|timid|ostracized|ruined\s+sites|fatal\s+fall|ancestors|intelligence|brutish|fringes|change\s+her\s+kin)\b/gi,
  attributes:
    /\b(?:AP|Magic\s+ATK|Melee\s+ATK|Ranged\s+ATK|Slash|Pierce|Crush|Physical|Heat|Cold|Electric|Immaterial|Poison|SPD|All\s+DEF|DEF|HP|Max\s+HP|Crit\s+Rate|Crit\s+DMG|Accuracy|Fire\s+DEF|Physical\s+DEF|Healing\s+Output|Basic\s+ATK\s+DMG|Formation\s+Cost|Intelligence|Vitality|Slash\s+Boost|Crush\s+Boost)\b/gi,
};

// Export sanitized highlighting patterns
export const korabiHighlighting = sanitizeHighlightPatterns(rawHighlightPatterns);

// SEO metadata
export const korabiSEO = {
  title: 'Korabi - Horizon Walker Character Guide',
  description:
    'Complete guide for Korabi, an EX rarity Mage character in Horizon Walker. Timid Kesak blood mage with powerful support abilities, healing, and area damage skills.',
  keywords: [
    'Korabi',
    'Horizon Walker',
    'EX rarity',
    'mage',
    'kesak',
    'human',
    'blood magic',
    'support',
    'healing',
    'debuffer',
    'team buffer',
    'slash damage',
    'vanguard',
    'rift nations',
    'guide',
    'stats',
    'build',
  ],
};
