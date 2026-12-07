// Valeta Character Data - Horizon Walker
// Based on the Zone Nova character data structure
import {
 validateCharacterData,
 sanitizeCharacterData,
 sanitizeHighlightPatterns,
} from '../../../utils/horizon-walker/data-validation.js';

const rawValetaData = {
 // Basic Character Information
 name: 'Valeta',
 image: 'Valeta', // Character image filename without extension
 rarity: 'EX', // EX, SS, S, A, B
 cost: 6, // Deployment cost
 tags: [
  'Warrior',
  'Support',
  'Healer',
  'Knight-nun',
  'Gate Guardian',
  'Divine Warrior',
  'Slash Damage',
  'Immaterial Damage',
  'Area Healing',
  'Self-Buffer',
  'Shield Provider',
  'Exorcist',
  'Vanguard',
  'Aradal Snow Mountain Convent',
  'Human (Noctis Nebula)',
  'Iron-blooded Ascetics',
 ], // Character role tags

 // Character Stats (Level 60)
 stats: {
  // Basic Stats
  strength: '11',
  technic: '7',
  intelligence: '7',
  vitality: '14',
  agility: '16',

  // Key Stats
  meleeAtk: '192',
  rangedAtk: '140',
  magicAtk: '153',
  maxHp: '931',
  spd: '93',
  startingAp: '128',
  apRecovery: '125',
  accuracy: '113',
  evade: '230',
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
  slashDef: '-30',
  pierceDef: '-30',
  crushDef: '-30',
  heatDef: '0',
  coldDef: '0',
  electricDef: '0',
  immaterialDef: '0',
  poisonDef: '0',
  blockRate: '0',
 },

 // Character Description
 description:
  'Known as "The Gate Guardian," Valeta is a strict knight-nun from Aradal Snow Mountain Convent who transformed from a controlling overseer into a devoted protector of novice knight-nuns.',

 // Character Profile
 profile: {
  age: '31',
  racial: 'Human (Noctis Nebula)',
  homeland: 'The Empire, Bethelburg',
  height: '160cm',
  birthday: 'February 21st',
  bwhRatio: '91(J)-48-91',
 },

 // Character Story
 story:
  'The nickname "The Gate Guardian" is not exactly an honorable one. Valeta, who was responsible for overseeing the novice nuns at the Aradal Snow Mountain Convent, was known for excessively controlling the novices, often found guarding the door. Out of resentment for her strict rules, the novice nuns gave her the nickname "The Gate Guardian." When the Rift Crisis began and they moved to Earth, Valeta returned to active duty, fighting on the front lines. She devoted herself to protecting the novice knight-nuns, and the nickname "Guardian of the Gate" gained much more honor compared to before. After arriving on Earth, the order no longer recruited new knight-nuns, leading Valeta to hope to serve as a Vanguard under the Human God.',

 // Unique Traits
 uniqueTraits: {
  ironBloodedAscetics: {
   name: 'Iron-blooded Ascetics',
   description: 'Formation Cost +2, Strength 3, Intelligence 4, Agility 2',
  },
  gateGuardian: {
   name: 'Gate Guardian',
   description:
    'Activates the Level 1 passive skill [The Gate Guardian]. [The Gate Guardian]: Gains 100 AP at the end of the turn, only once per battle, if there is an ally with HP below 40%.',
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
  spinningSlash: {
   gameKey: 'MoulinetAndCut',
   icon: 'UI_SkillIcon_OneHandedSword_BA',
   name: 'Spinning Slash',
   level: '10/10',
   type: 'Skill',
   apCost: 30,
   cooldown: 0,
   damage: {
    type: 'Melee ATK',
    value: '114%',
   },
   description:
    'Swings the sabre to attack the enemy. Deals Slash DMG equal to 114% of melee ATK.',
  },
  lightInTheDarkness: {
   gameKey: 'LightInTheDarkness',
   icon: 'UI_SkillIcon_LightInTheDarkness',
   name: 'Light in the Darkness',
   level: '10/10',
   type: 'Passive',
   apCost: 0,
   cooldown: 0,
   description:
    'When using a skill or attacking, restores HP to self and allies within a 5m radius based on {50,55,60,65,70,75,80,85,90,95}% of Magic ATK.',
  },
  swordOfTheUnknown: {
   gameKey: 'SwordOfUnknown',
   icon: 'UI_SkillIcon_SwordOfUnknown',
   name: 'Sword of the Unknown',
   level: '10/10',
   type: 'Skill',
   apCost: 45,
   cooldown: 3,
   description:
    'Channels divine power into the sword through prayer. Grants yourself a Shield equal to {200,220,240,260,280,300,320,340,360,380}% of Magic ATK and [Sword of the Unknown] for 3R. - [Sword of the Unknown]: On a successful hit, additionally deals additional Immaterial DMG equal to {50,55,60,65,70,75,80,85,90,95}% of Melee ATK.',
  },
  exorcistsCrusade: {
   gameKey: 'HolyWarOfExorcism',
   icon: 'UI_SkillIcon_HolyWarOfExorcism',
   name: "Exorcist's Crusade",
   level: '10/10',
   type: 'Passive',
   apCost: 0,
   cooldown: 0,
   description:
    'On a successful attack, gains [Salvation] and [Judgment] effects. - [Salvation]: Increases own Magic ATK by {10,11,12,13,14,15,16,17,18,19}%. Stacks up to 9 times. - [Judgment]: Increases own Melee ATK by {10,11,12,13,14,15,16,17,18,19}%. Stacks up to 9 times.',
  },
  darkSacrament: {
   gameKey: 'DarkSacrament',
   icon: 'UI_SkillIcon_DarkSacrament',
   name: 'Dark Sacrament',
   level: '10/10',
   type: 'Skill',
   apCost: 15,
   cooldown: 1,
   description:
    "Can only be activated while possessing 3 or more [Judgment] effects. Grants 3 stacks of [Angel of Judgment]. [Angel of Judgment]: Replaces the “Spinning Slash” skill with “Thornwhip of Condemnation.” At the end of the turn, 1 stack of [Angel of Judgment] is consumed. While [Angel of Judgment] is active, [Judgment] and [Salvation] effects cannot be gained. Thornwhip of Condemnation Strikes enemies with divine power. Deals Slash DMG equal to {90,99,108,117,126,135,144,153,162,171}% of Melee ATK to enemies within a 5m 120° fan-shaped area, and deals additional Immaterial DMG equal to {100,110,120,130,140,150,160,170,180,190}% of Magic ATK for each [Judgment] effect possessed.",
  },
  thornwhipOfCondemnation: {
   gameKey: 'CheckDarkSacrament',
   icon: 'UI_SkillIcon_CheckDarkSacrament',
   name: 'Thornwhip of Condemnation',
   level: 'Transform',
   type: 'Skill',
   apCost: 30,
   cooldown: 0,
   damage: {
    type: 'Melee ATK + Magic ATK',
    value: '171% + 190% per [Judgment]',
   },
   description:
    'Strikes enemies with divine power. Deals Slash DMG equal to 171% of melee ATK to enemies within a 5m, 120° fan range, and additional Immaterial DMG equal to 190% of magic ATK for each [Judgment] effect possessed.',
  },
 },

 // Weapon
 weapon: {
  name: "The Bloody Acacia",
  flavor: "A rapier adorned with thorny embellishments, this weapon was created to commemorate the shameful incident when a certain demon nearly infiltrated the \"Sisterhood of Hirinna.\" The patterns on the blade represent the teachings of the Hirinna Order, while the thorny vines symbolize the demon's intrusion, and the blood at the tip signifies the punishment for such transgressions. It is said that due to the fused body of the demon within the vines, the shape of the sword changes when held by a rightful bearer. Should the wielder desire a discipline accompanied by blood, the Bloody Acacia will gladly respond to that will.",
  type: "One-handed sword",
  rarity: 'EX',
  image: "Weapon_FullIMG_Red_Acacia",
  imageOnR2: true,
  maxLevel: 60,
  stats: {
   "Melee ATK (weapon)": "84",
   "Magic ATK (weapon)": "84",
   "AP Recovery (%)": "+14%",
  },
  uniqueSkills: {
   unique: {
    name: "Blood on the Edge",
    type: 'Unique',
    description: "During battle, increases Immaterial Boost by {24,30,36,42,48}%. On a successful attack, has a {80,85,90,95,100}% chance to deal Additional Immaterial DMG equal to {100,125,150,175,200}% of magic ATK. If you defeat an enemy, restores HP of all allies by {80,100,120,140,160}% of magic ATK at the end of the turn.",
   },
   signature: {
    name: "Valeta Signature: Thornwhip of Condemnation",
    type: 'Signature',
    description: "During battle, reduces the AP cost of Basic Skills by 20%. At the start of battle, gains 3 stacks of [Judgment].",
   },
  },
  levelStats: {
   "Melee ATK (weapon)": [13.2, 84.0],
   "Magic ATK (weapon)": [13.2, 84.0],
   "AP Recovery (%)": [2.2, 14.0],
  },
  exLevels: {
   effects: [
    { name: "During battle, increases Immaterial Boost", valuesByLevel: "24% / 30% / 36% / 42% / 48%" },
    { name: "On a successful attack, has a", valuesByLevel: "80% / 85% / 90% / 95% / 100%" },
    { name: "% chance to deal Additional Immaterial DMG equal", valuesByLevel: "100% / 125% / 150% / 175% / 200%" },
    { name: "If you defeat an enemy, restores HP of all allies", valuesByLevel: "80% / 100% / 120% / 140% / 160%" },
   ],
  },
 },
 rarityStages: {
  'EX': {
   strength: 8,
   technic: 7,
   intelligence: 7,
   vitality: 13,
   agility: 14,
   maxHp: 865,
   meleeAtk: 153,
   rangedAtk: 140,
   magicAtk: 153,
   evade: 204,
   apRecovery: 120,
   startingAp: 123
  },
  'EX 1': {
   strength: 9,
   technic: 7,
   intelligence: 7,
   vitality: 13,
   agility: 14,
   maxHp: 865,
   meleeAtk: 166,
   rangedAtk: 140,
   magicAtk: 153,
   evade: 204,
   apRecovery: 120,
   startingAp: 123
  },
  'EX 2': {
   strength: 9,
   technic: 7,
   intelligence: 7,
   vitality: 13,
   agility: 15,
   maxHp: 865,
   meleeAtk: 166,
   rangedAtk: 140,
   magicAtk: 153,
   evade: 217,
   apRecovery: 122,
   startingAp: 125
  },
  'EX 3': {
   strength: 10,
   technic: 7,
   intelligence: 7,
   vitality: 13,
   agility: 15,
   maxHp: 865,
   meleeAtk: 179,
   rangedAtk: 140,
   magicAtk: 153,
   evade: 217,
   apRecovery: 122,
   startingAp: 125
  },
  'EX 4': {
   strength: 10,
   technic: 7,
   intelligence: 7,
   vitality: 13,
   agility: 16,
   maxHp: 865,
   meleeAtk: 179,
   rangedAtk: 140,
   magicAtk: 153,
   evade: 230,
   apRecovery: 125,
   startingAp: 128
  },
  'EX 5': {
   strength: 10,
   technic: 7,
   intelligence: 7,
   vitality: 14,
   agility: 16,
   maxHp: 931,
   meleeAtk: 179,
   rangedAtk: 140,
   magicAtk: 153,
   evade: 230,
   apRecovery: 125,
   startingAp: 128
  },
  'EX 6': {
   strength: 11,
   technic: 7,
   intelligence: 7,
   vitality: 14,
   agility: 16,
   maxHp: 931,
   meleeAtk: 192,
   rangedAtk: 140,
   magicAtk: 153,
   evade: 230,
   apRecovery: 125,
   startingAp: 128
  },
 },
 heroId: 48,

  rarityStages: {
    'EX': {
      strength: 8,
      technic: 7,
      intelligence: 7,
      vitality: 13,
      agility: 14,
      maxHp: 865,
      meleeAtk: 153,
      rangedAtk: 140,
      magicAtk: 153,
      evade: 204,
      apRecovery: 120,
      startingAp: 123
    },
    'EX 1': {
      strength: 9,
      technic: 7,
      intelligence: 7,
      vitality: 13,
      agility: 14,
      maxHp: 865,
      meleeAtk: 166,
      rangedAtk: 140,
      magicAtk: 153,
      evade: 204,
      apRecovery: 120,
      startingAp: 123
    },
    'EX 2': {
      strength: 9,
      technic: 7,
      intelligence: 7,
      vitality: 13,
      agility: 15,
      maxHp: 865,
      meleeAtk: 166,
      rangedAtk: 140,
      magicAtk: 153,
      evade: 217,
      apRecovery: 122,
      startingAp: 125
    },
    'EX 3': {
      strength: 10,
      technic: 7,
      intelligence: 7,
      vitality: 13,
      agility: 15,
      maxHp: 865,
      meleeAtk: 179,
      rangedAtk: 140,
      magicAtk: 153,
      evade: 217,
      apRecovery: 122,
      startingAp: 125
    },
    'EX 4': {
      strength: 10,
      technic: 7,
      intelligence: 7,
      vitality: 13,
      agility: 16,
      maxHp: 865,
      meleeAtk: 179,
      rangedAtk: 140,
      magicAtk: 153,
      evade: 230,
      apRecovery: 125,
      startingAp: 128
    },
    'EX 5': {
      strength: 10,
      technic: 7,
      intelligence: 7,
      vitality: 14,
      agility: 16,
      maxHp: 931,
      meleeAtk: 179,
      rangedAtk: 140,
      magicAtk: 153,
      evade: 230,
      apRecovery: 125,
      startingAp: 128
    },
    'EX 6': {
      strength: 11,
      technic: 7,
      intelligence: 7,
      vitality: 14,
      agility: 16,
      maxHp: 931,
      meleeAtk: 192,
      rangedAtk: 140,
      magicAtk: 153,
      evade: 230,
      apRecovery: 125,
      startingAp: 128
    },
  },
};

// Validate and sanitize the character data
const validation = validateCharacterData(rawValetaData);
if (!validation.isValid) {
 throw new Error(`Character data validation failed: ${validation.errors.join(', ')}`);
}

// Export sanitized character data
export const valetaData = sanitizeCharacterData(rawValetaData);

// Highlighting terms for this character - optimized to prevent ReDoS attacks
const rawHighlightPatterns = {
 damage: /\b(?:\d{1,3}%\s+of\s+\w{3,15}\s+ATK|\d{1,3}%\s+as\s+\w{3,15}\s+DMG|\w{3,15}\s+DMG)\b/gi,
 effects: /\[([^[\]]{1,150})]/g,
 buffsDebuffs:
  /\b(?:Iron-blooded\s+Ascetics|Gate\s+Guardian|The\s+Gate\s+Guardian|Sword\s+of\s+the\s+Unknown|Salvation|Judgment|Angel\s+of\s+Condemnation|Thornwhip\s+of\s+Judgment|Blood\s+on\s+the\s+Edge|Thornwhip\s+of\s+Condemnation|exorcist|crusade|dark\s+sacrament|divine\s+power|shield\s+effect|additional\s+immaterial\s+dmg)\b/gi,
 percentages: /\b(\d{1,3}%)\b/g,
 statChanges: /\b(?:reduces?|increases?|decreases?)\s+(?:\w{1,15}\s+){0,5}by\s+(\d{1,3}%?)\b/gi,
 keywords:
  /\b(?:Gate\s+Guardian|Aradal\s+Snow\s+Mountain\s+Convent|novice\s+nuns|knight-nuns|controlling\s+overseer|strict\s+rules|Rift\s+Crisis|front\s+lines|devoted\s+protector|Human\s+God|Vanguard|sabre\s+attack|divine\s+power|prayer\s+channel|exorcist\s+crusade|dark\s+sacrament|thornwhip|fan\s+range|bloody\s+acacia|condemnation)\b/gi,
 attributes:
  /\b(?:AP|Melee\s+ATK|Ranged\s+ATK|Magic\s+ATK|All\s+ATK|Slash|Pierce|Crush|Heat|Cold|Electric|Immaterial|Poison|SPD|CRIT\s+rate|CRIT\s+DMG|Accuracy|Evade|HP|Max\s+HP|AP\s+Recovery|Intelligence|Strength|Technic|Vitality|Agility|Formation\s+Cost|Immaterial\s+Boost|Additional\s+Immaterial\s+DMG)\b/gi,
};

// Export sanitized highlighting patterns
export const valetaHighlighting = sanitizeHighlightPatterns(rawHighlightPatterns);

// SEO metadata
export const valetaSEO = {
 title: 'Valeta - Horizon Walker Character Guide',
 description:
  'Complete guide for Valeta, an EX rarity Gate Guardian character in Horizon Walker. Knight-nun from Aradal Snow Mountain Convent with divine warrior abilities and area healing.',
 keywords: [
  'Valeta',
  'Horizon Walker',
  'EX rarity',
  'warrior',
  'support',
  'healer',
  'gate guardian',
  'knight-nun',
  'divine warrior',
  'exorcist',
  'slash damage',
  'immaterial damage',
  'area healing',
  'aradal snow mountain convent',
  'guide',
  'stats',
  'build',
 ],
};
