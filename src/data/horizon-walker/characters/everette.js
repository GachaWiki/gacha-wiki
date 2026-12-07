// Everette Character Data - Horizon Walker
// Based on the Zone Nova character data structure
import {
 validateCharacterData,
 sanitizeCharacterData,
 sanitizeHighlightPatterns,
} from '../../../utils/horizon-walker/data-validation.js';

const rawEveretteData = {
 // Basic Character Information
 name: 'Everette',
 image: 'Everette', // Character image filename without extension
 rarity: 'EX', // EX, SS, S, A, B
 cost: 8, // Deployment cost
 tags: [
  'Mage',
  'Magic User',
  'Area Damage',
  'Support',
  'Teleportation',
  'Crowd Control',
  'Team Buffer',
  'Heat Damage',
  'Immaterial Damage',
 ], // Character role tags

 // Character Stats (Level 60)
 stats: {
  // Basic Stats
  strength: '5',
  technic: '7',
  intelligence: '30',
  vitality: '13',
  agility: '13',

  // Key Stats
  meleeAtk: '64',
  rangedAtk: '89',
  magicAtk: '496',
  maxHp: '832',
  spd: '83',
  startingAp: '117',
  apRecovery: '112',
  accuracy: '102',
  evade: '171',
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
  slashDef: '10',
  pierceDef: '10',
  crushDef: '10',
  heatDef: '50',
  coldDef: '50',
  electricDef: '50',
  immaterialDef: '50',
  poisonDef: '0',
  blockRate: '0',
 },

 // Character Description
 description:
  'The awakened Sorceress Queen of the Highland Elves, wielding immense magical power and ancient arcane knowledge to protect her people.',

 // Weapon Information
 weapon: {
  name: "The Queen's Platinum Staff",
  flavor: "This staff is said to have been used by the Eternal Queen in the past. Her pure and overwhelming magical power has infused it over time, making it unusable by anyone else. However, when the queen wields it herself, she is able to fully harness its immense magical energy.",
  type: "Staff",
  rarity: 'EX',
  image: "Weapon_FullIMG_StaffOfTheEnd",
  imageOnR2: true,
  maxLevel: 60,
  stats: {
   "Magic ATK (weapon)": "77",
   "Starting AP": "+49",
  },
  uniqueSkills: {
   unique: {
    name: "Epilogue",
    type: 'Unique',
    description: "Once per round, at the start of your turn, your magic ATK increases by {0.4,0.5,0.6,0.7,0.8}% for each unit of AP you hold above 100. (For example, holding 300 AP results in a magic ATK increase of {80,100,120,140,160}%)",
   },
   signature: {
    name: "Everette Signature: The Eternal Queen",
    type: 'Signature',
    description: "AP Recovery increases by 12%. Additionally, when Everette hits 3 / 4 / 5 or more enemies in a single attack, special effects are granted to her. [Beautiful Queen]: Everette's Crit Rate increases by 100% for 2R. [Elegant Queen]: Everette's Immaterial Boost increases by 300% for 2R. [Eternal Queen]: Everette's Crit DMG increases by 300% for 2R.",
    note: "This signature skill only activates when Everette equips this weapon.",
   },
  },
  levelStats: {
   "Magic ATK (weapon)": [12.1, 77.0],
   "Starting AP": [7.7, 49.0],
  },
  exLevels: {
   effects: [
    { name: "Once per round, at the start of your turn, your magic ATK increases", valuesByLevel: "0.4% / 0.5% / 0.6% / 0.7% / 0.8%" },
    { name: "(For example, holding 300 AP results in a magic ATK increase", valuesByLevel: "80% / 100% / 120% / 140% / 160%" },
   ],
  },
 },

 // Character Profile
 profile: {
  age: '997',
  racial: 'Highland Elf',
  homeland: 'Kingdom of Platinum Bough, Skyplateau Palace',
  height: '188cm',
  birthday: '??',
  bwhRatio: '112(N)-62-115',
 },

 // Character Story
 story:
  'At the highest point of the Noctis Nebula world lies the heart of the ancient, exalted Kingdom of Platinum Bough, where the slumbering Sorceress Queen resides. This Elven Queen, whose transcendent power once caused even the spirits to tremble, made a pact: the spirits would watch over all Highland Elves, and in return, she would refrain from interfering in worldly matters, pledging herself to an eternal slumber. All humans and elves alike have long revered this powerful being, calling her the "Eternal Queen."\n\nHowever, when the Rift brought about an age of destruction, the spirits fled from the threat, breaking their golden pact. This caused the queen to awaken. She was horrified to find the Kingdom of Platinum Bough in ruins, and enraged at the spirits for breaking their vow. Determined to protect her people herself, she tore through space with her immense power, opening a passage to Earth - a relatively nearby and intact world - and led her people there. Though the effort took a heavy toll on her strength, the queen felt satisfaction in having guided her people to safety.\n\nNow, as she rests to regain her power, her fury against the Rift remains strong. It won\'t be long before she returns to the battlefield, ready to fight once again.',

 // Unique Traits
 uniqueTraits: {
  ancientArchmage: {
   name: 'Ancient Archmage',
   description:
    'Activates the Level 1 passive skill [Ancient Archmage]. [Ancient Archmage]: Whenever Everette uses a skill other than Standby or a Combat skill, her Magic ATK increases by 100%. This effect is removed at the end of the turn in which she uses a Standby or Attack skill. Can stack up to 5 times.',
  },
  worldContract: {
   name: 'The World Contract',
   description:
    'Activates the Level 2 passive skill [Temporal Manipulation]. [Temporal Manipulation]: During battle, grants all allies the [Time Acceleration] effect and all enemies the [Time Deceleration] effect. - [Time Acceleration]: Increases SPD by 10, AP Recovery by 10, and Immaterial DEF by 100. - [Time Deceleration]: Reduces ACC by 10%, Evasion by 10%, and Immaterial DEF by 100.',
  },
  highlandElf: {
   name: 'Highland Elf',
   description: 'Intelligence 1, Heat DEF 50, Cold DEF 50, Electric DEF 50, Immaterial DEF 50',
  },
  interested: {
   name: 'Interested',
   description: 'Interested in the chosen Human. Unlocks at Gift Affection Level 5: becomes active after reaching 2,000 affection points through gift-giving.',
  },
 },

 // Skills and Passive
 skills: {
  summonEnergy: {
   gameKey: 'SummonEnergy',
   icon: 'UI_SkillIcon_SummonEnergy',
   name: 'Summon Energy',
   level: '10/10',
   type: 'Skill',
   apCost: 60,
   cooldown: 0,
   damage: {
    type: 'Magic ATK',
    value: '152%',
   },
   description:
    'Releases pure energy in the form of a heat ray to attack. Deals Heat DMG equal to N% of magic ATK to enemies within a 2m by 7m rectangular area. This skill cannot be used for a Weak Point Attack.',
  },
  spatialShift: {
   gameKey: 'SpaceWarp',
   icon: 'UI_SkillIcon_SpaceWarp',
   name: 'Spatial Shift',
   level: '10/10',
   type: 'Skill',
   apCost: 30,
   cooldown: 1,
   description:
    'Crosses through space-time to reach the desired location. Teleports to a specified location within a radius of 18m.',
  },
  starlightGaze: {
   gameKey: 'SummonStarlight',
   icon: 'UI_SkillIcon_SummonStarlight',
   name: 'Starlight Gaze',
   level: '10/10',
   type: 'Skill',
   apCost: 60,
   cooldown: 2,
   description:
    'Causes starlight to shine upon the enemy. Applies [Starlight Gaze] to the target and grants yourself 3 stacks of [Aurora]. - [Starlight Gaze]: Reduces All ATK by {20,22,24,26,28,30,32,34,36,38}% and creates a 7m-radius [Starlight] zone that follows the target. - [Aurora]: While active, performs a Support ATK using [Delayed Aurora] when an ally attacks an enemy affected by [Starlight Gaze] within the [Starlight] zone.  Delayed Aurora Deals Heat DMG equal to {90,99,108,117,126,135,144,153,162,171}% of Magic ATK to enemies affected by [Starlight Gaze] within a 2m*7m rectangular area. Restores HP to all allies in the [Starlight] zone equal to {20,22,24,26,28,30,32,34,36,38}% of Magic ATK. Consumes 1 stack of [Aurora]. This skill cannot perform Weak Point Attacks.',
  },
  delayedAurora: {
   gameKey: 'DistortedStarlight',
   icon: 'UI_SkillIcon_DistortedStarlight',
   name: 'Warped Starlight',
   level: '10/10',
   type: 'Skill',
   apCost: 0,
   cooldown: 0,
   damage: {
    type: 'Magic ATK',
    value: '152%',
   },
   description:
    'Distorted starlight illuminates the battlefield, twisting possibilities to forcibly turn the tide in favor. At the start of each round, increases the CRIT rate of all allies by {10,11,12,13,14,15,16,17,18,19}% for 1R. At the start of each round, decreases the CRIT rate of all enemies by {10,11,12,13,14,15,16,17,18,19}% for 1R.',
  },
  warpedStarlight: {
   gameKey: 'CastingStarlightShower',
   icon: 'UI_SkillIcon_CastingStarlightShower',
   name: 'Cast: Starlight Shower',
   level: '10/10',
   type: 'Passive',
   apCost: 0,
   cooldown: 0,
   description:
    'Prepares a grand spell. During casting, movement, evasion, and response are not possible, and own Aggro Adjustment increases. On the next turn, gains 100 AP to activate the \'Starlight Shower\' skill. Alternatively, can prepare the spell once more in the same manner. In this case, on the following turn, gains 200 AP to activate the \'Starlight Shower - Ultimate\' skill. Starlight Shower Calls forth starlight to attack enemies. Deals Immaterial DMG equal to {130,143,156,169,182,195,208,221,234,247}% of magic ATK to all enemies within a 5m radius. Starlight Shower - Ultimate Calls forth even more starlight to attack enemies. Deals Immaterial DMG equal to {380,418,456,494,532,570,608,646,684,722}% of magic ATK to all enemies within a 7m radius.',
  },
  castStarlightShower: {
   gameKey: 'CastingStarlightShower',
   icon: 'UI_SkillIcon_CastingStarlightShower',
   name: 'Cast: Starlight Shower',
   level: '10/10',
   type: 'Skill',
   apCost: 80,
   cooldown: 0,
   description:
    'Prepares a grand spell. During casting, movement, evasion, and response are not possible, and own Aggro Adjustment increases. On the next turn, gains 100 AP to activate the \'Starlight Shower\' skill. Alternatively, can prepare the spell once more in the same manner. In this case, on the following turn, gains 200 AP to activate the \'Starlight Shower - Ultimate\' skill. Starlight Shower Calls forth starlight to attack enemies. Deals Immaterial DMG equal to {130,143,156,169,182,195,208,221,234,247}% of magic ATK to all enemies within a 5m radius. Starlight Shower - Ultimate Calls forth even more starlight to attack enemies. Deals Immaterial DMG equal to {380,418,456,494,532,570,608,646,684,722}% of magic ATK to all enemies within a 7m radius.',
  },
  starlightShower: {
   gameKey: 'CastingStarlightShower',
   icon: 'UI_SkillIcon_CastingStarlightShower',
   name: 'Starlight Shower',
   level: '10/10',
   type: 'Skill',
   apCost: 100,
   cooldown: 0,
   damage: {
    type: 'Magic ATK',
    value: '247%',
   },
   description:
    'Calls forth starlight to attack enemies. Deals Immaterial DMG equal to 247% of magic ATK to all enemies within a 5m radius.',
  },
  starlightShowerUltimate: {
   gameKey: 'CastingStarlightShower',
   icon: 'UI_SkillIcon_CastingStarlightShower',
   name: 'Starlight Shower - Ultimate',
   level: '10/10',
   type: 'Skill',
   apCost: 200,
   cooldown: 0,
   damage: {
    type: 'Magic ATK',
    value: '722%',
   },
   description:
    'Calls forth even more starlight to attack enemies. Deals Immaterial DMG equal to 722% of magic ATK to all enemies within a 7m radius.',
  },
 },
 rarityStages: {
  'EX': {
   strength: 5,
   technic: 7,
   intelligence: 23,
   vitality: 11,
   agility: 11,
   maxHp: 704,
   meleeAtk: 64,
   rangedAtk: 89,
   magicAtk: 384,
   evade: 145,
   apRecovery: 107,
   startingAp: 112
  },
  'EX 1': {
   strength: 5,
   technic: 7,
   intelligence: 25,
   vitality: 11,
   agility: 11,
   maxHp: 704,
   meleeAtk: 64,
   rangedAtk: 89,
   magicAtk: 416,
   evade: 145,
   apRecovery: 107,
   startingAp: 112
  },
  'EX 2': {
   strength: 5,
   technic: 7,
   intelligence: 26,
   vitality: 11,
   agility: 11,
   maxHp: 704,
   meleeAtk: 64,
   rangedAtk: 89,
   magicAtk: 432,
   evade: 145,
   apRecovery: 107,
   startingAp: 112
  },
  'EX 3': {
   strength: 5,
   technic: 7,
   intelligence: 26,
   vitality: 11,
   agility: 13,
   maxHp: 704,
   meleeAtk: 64,
   rangedAtk: 89,
   magicAtk: 432,
   evade: 171,
   apRecovery: 112,
   startingAp: 117
  },
  'EX 4': {
   strength: 5,
   technic: 7,
   intelligence: 26,
   vitality: 13,
   agility: 13,
   maxHp: 832,
   meleeAtk: 64,
   rangedAtk: 89,
   magicAtk: 432,
   evade: 171,
   apRecovery: 112,
   startingAp: 117
  },
  'EX 5': {
   strength: 5,
   technic: 7,
   intelligence: 28,
   vitality: 13,
   agility: 13,
   maxHp: 832,
   meleeAtk: 64,
   rangedAtk: 89,
   magicAtk: 464,
   evade: 171,
   apRecovery: 112,
   startingAp: 117
  },
  'EX 6': {
   strength: 5,
   technic: 7,
   intelligence: 30,
   vitality: 13,
   agility: 13,
   maxHp: 832,
   meleeAtk: 64,
   rangedAtk: 89,
   magicAtk: 496,
   evade: 171,
   apRecovery: 112,
   startingAp: 117
  },
 },
 heroId: 3,

  rarityStages: {
    'EX': {
      strength: 5,
      technic: 7,
      intelligence: 23,
      vitality: 11,
      agility: 11,
      maxHp: 704,
      meleeAtk: 64,
      rangedAtk: 89,
      magicAtk: 384,
      evade: 145,
      apRecovery: 107,
      startingAp: 112
    },
    'EX 1': {
      strength: 5,
      technic: 7,
      intelligence: 25,
      vitality: 11,
      agility: 11,
      maxHp: 704,
      meleeAtk: 64,
      rangedAtk: 89,
      magicAtk: 416,
      evade: 145,
      apRecovery: 107,
      startingAp: 112
    },
    'EX 2': {
      strength: 5,
      technic: 7,
      intelligence: 26,
      vitality: 11,
      agility: 11,
      maxHp: 704,
      meleeAtk: 64,
      rangedAtk: 89,
      magicAtk: 432,
      evade: 145,
      apRecovery: 107,
      startingAp: 112
    },
    'EX 3': {
      strength: 5,
      technic: 7,
      intelligence: 26,
      vitality: 11,
      agility: 13,
      maxHp: 704,
      meleeAtk: 64,
      rangedAtk: 89,
      magicAtk: 432,
      evade: 171,
      apRecovery: 112,
      startingAp: 117
    },
    'EX 4': {
      strength: 5,
      technic: 7,
      intelligence: 26,
      vitality: 13,
      agility: 13,
      maxHp: 832,
      meleeAtk: 64,
      rangedAtk: 89,
      magicAtk: 432,
      evade: 171,
      apRecovery: 112,
      startingAp: 117
    },
    'EX 5': {
      strength: 5,
      technic: 7,
      intelligence: 28,
      vitality: 13,
      agility: 13,
      maxHp: 832,
      meleeAtk: 64,
      rangedAtk: 89,
      magicAtk: 464,
      evade: 171,
      apRecovery: 112,
      startingAp: 117
    },
    'EX 6': {
      strength: 5,
      technic: 7,
      intelligence: 30,
      vitality: 13,
      agility: 13,
      maxHp: 832,
      meleeAtk: 64,
      rangedAtk: 89,
      magicAtk: 496,
      evade: 171,
      apRecovery: 112,
      startingAp: 117
    },
  },
};

// Validate and sanitize the character data
const validation = validateCharacterData(rawEveretteData);
if (!validation.isValid) {
 throw new Error(`Character data validation failed: ${validation.errors.join(', ')}`);
}

// Export sanitized character data
export const everetteData = sanitizeCharacterData(rawEveretteData);

// Highlighting terms for this character - optimized to prevent ReDoS attacks
const rawHighlightPatterns = {
 damage: /\b(?:\d{1,3}%\s+of\s+\w{3,15}\s+ATK|\d{1,3}%\s+as\s+\w{3,15}\s+DMG|\w{3,15}\s+DMG)\b/gi,
 effects: /\[([^[\]]{1,150})\]/g,
 buffsDebuffs:
  /\b(?:Starlight\s+Gaze|Aurora|Delayed\s+Aurora|Time\s+Acceleration|Time\s+Deceleration|Temporal\s+Manipulation|Starlight|Ancient\s+Archmage|World\s+Contract|Highland\s+Elf|Weakness\s+Attack|Aggro\s+Adjustment)\b/gi,
 percentages: /\b(\d{1,3}%)\b/g,
 statChanges: /\b(?:reduces?|increases?|decreases?)\s+(?:\w{1,15}\s+){0,5}by\s+(\d{1,3}%?)\b/gi,
 keywords:
  /\b(?:teleports?|casting|grand\s+spell|chosen\s+Human|Eternal\s+Queen|Highland\s+Elves|Sorceress\s+Queen|Kingdom\s+of\s+Platinum\s+Bough)\b/gi,
 attributes:
  /\b(?:AP|Magic\s+ATK|Heat|Immaterial|Physical|Slash|Pierce|Crush|Cold|Electric|Poison|Evasion|All\s+ATK|DEF|SPD|Intelligence|CRIT\s+rate|ACC|HP)\b/gi,
};

// Export sanitized highlighting patterns
export const everetteHighlighting = sanitizeHighlightPatterns(rawHighlightPatterns);

// SEO metadata
export const everetteSEO = {
 title: 'Everette - Horizon Walker Character Guide',
 description:
  'Complete guide for Everette, an EX rarity Mage character in Horizon Walker. The awakened Sorceress Queen with powerful area magic and support abilities.',
 keywords: [
  'Everette',
  'Horizon Walker',
  'EX rarity',
  'mage',
  'magic user',
  'Highland Elf',
  'Sorceress Queen',
  'area damage',
  'support',
  'guide',
  'stats',
  'build',
 ],
};
