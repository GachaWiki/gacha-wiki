// Araha Character Data - Horizon Walker
// Based on the Zone Nova character data structure
import {
 validateCharacterData,
 sanitizeCharacterData,
 sanitizeHighlightPatterns,
} from '../../../utils/horizon-walker/data-validation.js';

const rawArahaData = {
 // Basic Character Information
 name: 'Araha',
 image: 'Araha', // Character image filename without extension
 rarity: 'SS', // EX, SS, S, A, B
 cost: 4, // Deployment cost
 tags: [
  'Sniper',
  'Ranged Damage',
  'Pierce Damage',
  'Stealth',
  'Support Fire',
  'Critical Damage',
  'Counter Attack',
  'Wood Elf',
  'Accuracy Support',
  'Drone User',
  'Wire Maneuver',
  'Mobility',
 ], // Character role tags

 // Character Stats (Level 60)
 stats: {
  // Basic Stats
  strength: '7',
  technic: '19',
  intelligence: '9',
  vitality: '9',
  agility: '10',

  // Key Stats
  meleeAtk: '89',
  rangedAtk: '243',
  magicAtk: '115',
  maxHp: '576',
  spd: '83',
  startingAp: '145',
  apRecovery: '111',
  accuracy: '105',
  evade: '140',
  critRate: '10',
  critDmg: '150',

  // Attribute Boost
  slashBoost: '0',
  pierceBoost: '6',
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
  'A Wood Elf sniper and one of the rare survivors who refused to abandon their forest. Now serves as a Vanguard for Discover, seeking to end the Rift Crisis and rebuild what was lost.',

 // Character Profile
 profile: {
  age: '210',
  racial: 'Wood Elf',
  homeland: 'The Empire, Kaisersberg',
  height: '160cm',
  birthday: 'February 9th',
  bwhRatio: '80(G)-47-88',
 },

 // Character Story
 story:
  "Among the Wood Elves who refused to abandon their forest, few lived to tell the tale. Araha, an archer with flawless aim, was one of the rare survivors. Unlike her kin, her parents had served the Empire, and she had grown up among humans. This background made the decision to flee through a Rift an easy one, but the escape took its toll. The real tragedy wasn't leaving her homeland behind. It was losing her family to the Rift's Oblivia. Grief consumed Araha, but just as she was about to be lost to it, Yeon Chae-young, an agent of the Bureau of Rift Management, pulled her back. \"You can't bring them back... but you can at least make those responsible pay.\" That simple suggestion turned her sorrow into purpose. Araha was a natural with a bow, and adapting to a sniper rifle came easily. Before long, she became one of the few non-humans to be recruited as a Vanguard for Discover. She now has only one goal - to end the Rift Crisis and rebuild what was lost. It's a distant dream, but if there's even the slightest chance of finding her family again - she'll do whatever it takes.",

 // Unique Traits
 uniqueTraits: {
  bullsEye: {
   name: "Bullseye",
   description:
    "Activates the Level 1 passive skill [Bullseye]. [Bullseye]: When an ally is attacked, performs a Support Counterattack.",
  },
  guaranteedHit: {
   name: 'Guaranteed Hit',
   description:
    "On a successful attack, inflicts [Drone Target] on the enemy for 2R. [Drone Target]: At the end of a turn in which Araha uses Wire Maneuver Shot, sends a self-destruct drone to each target, dealing additional Pierce DMG equal to 300% of Ranged ATK.",
  },
  woodElf: {
   name: 'Wood Elf',
   description: 'Agility 1, AP Recovery 4%',
  },
  interested: {
   name: 'Interested',
   description: 'Interested in the Chosen Human. Unlocks at Gift Affection Level 5: becomes active after reaching 2,000 affection points through gift-giving.',
  },
 },

 // Weapon Information
 weapon: {
  name: "JK220 Artemis",
  flavor: "The JK220 Artemis Face Modeling is a masterpiece of cutting-edge technology and precision engineering, custom-made for the top sniper of the Bureau of Rift Management. This weapon boasts exceptional lethality and features the latest military software, \"Artemis,\" applied to its barrel, enabling the user to evade enemy detection more effectively. It is said that the name JK220 was chosen to honor the best sniper of the Bureau of Rift Management.",
  type: "Rifle",
  rarity: 'EX',
  image: "Weapon_FullIMG_JK220_Artemis",
  imageOnR2: true,
  maxLevel: 60,
  stats: {
   "Ranged ATK (weapon)": "91",
   "Crit DMG (%)": "+70%",
  },
  uniqueSkills: {
   unique: {
    name: "The Phantom Menace",
    type: 'Unique',
    description: "Increases Counterattack DMG and Support Counterattack DMG by {20,40,60,80,100}% during battle. On a successful Support Counterattack, increases Ranged ATK by {10,20,30,40,50}% for 2R. Stacks up to 10 times. On a successful additional Response, increases Pierce Boost by {10,20,30,40,50}% for 2R. Stacks up to 10 times.",
   },
   signature: {
    name: "Araha Signature: Ghost",
    type: 'Signature',
    description: "On a successful Support Counterattack or when an ally is hit, performs an additional Response against a random enemy and gains 20 AP. On a successful attack, reduces the cooldown of \"Wire Maneuver Shot\" by 1R. At the end of a turn in which she attacks, enters Stealth for 3R. Unlocks the active skill \"Rapid Covert Maneuver\" during battle.  Rapid Covert Maneuver The AI ARTEMIS maintains stable control of the mobility drones without overloading them. Leaps to the designated location. When this skill is used, grants [ARTEMIS: Scan Battlefield] to allies within 3m of the landing point for 1R and enters Stealth for 3R. When this skill is used, increases Additional DMG Boost by 100% for 3R. [ARTEMIS: Scan Battlefield]: Grants a Shield equal to 100% of Ranged ATK until the end of the Round and restores HP equal to 100% of Ranged ATK.",
   },
  },
  levelStats: {
   "Ranged ATK (weapon)": [14.3, 91.0],
   "Crit DMG (%)": [11.0, 70.0],
  },
  exLevels: {
   effects: [
    { name: "During battle, increases Counterattack DMG and Support Counterattack DMG", valuesByLevel: "20% / 40% / 60% / 80% / 100%" },
    { name: "On a successful Support Counterattack, increases Ranged ATK (2R, stacks up to 10 times)", valuesByLevel: "10% / 20% / 30% / 40% / 50%" },
    { name: "On a successful additional Response, increases Pierce Boost (2R, stacks up to 10 times)", valuesByLevel: "10% / 20% / 30% / 40% / 50%" },
   ],
  },
 },

 // Skills and Passive
 skills: {
  sniping: {
   gameKey: 'Sniping',
   icon: 'UI_SkillIcon_SniperRifle_BA',
   name: 'Sniping',
   level: '10/10',
   type: 'Skill',
   apCost: 60,
   cooldown: 0,
   damage: {
    type: 'Ranged ATK',
    value: '190%',
   },
   description:
    "Snipes an enemy with a rifle. Deals Pierce DMG equal to N% of Ranged ATK and makes the target Unable to Counterattack for 1 round. During this attack, own ACC temporarily decreases by 15%.",
  },
  supportFire: {
   gameKey: 'ShootingSupport',
   icon: 'UI_SkillIcon_ShootingSupport',
   name: 'Support Fire',
   level: '10/1',
   type: 'Passive',
   apCost: 0,
   cooldown: 0,
   description:
    "Gains 10 AP on each successful Support Counterattack or Support Attack.",
  },
  camouflage: {
   gameKey: 'Camouflage',
   icon: 'UI_SkillIcon_Camouflage',
   name: 'Camouflage',
   level: '10/10',
   type: 'Skill',
   apCost: 33,
   cooldown: 2,
   description:
    "Uses the drone's optical functions to conceal herself. Gains [Camouflage: Stealth] for 3R. - [Camouflage: Stealth]: Enters Stealth and cannot be targeted by enemy skills. While in Stealth, the first attack made has 100% Crit Rate and {3,6,9,12,15,18,21,24,27,30}% increased Crit DMG.",
  },
  wireManeuverShot: {
   gameKey: 'WireShot',
   icon: 'UI_SkillIcon_WireShot',
   name: 'Wire Maneuver Shot',
   level: '10/10',
   type: 'Skill',
   apCost: 90,
   cooldown: 0,
   damage: {
    type: 'Ranged ATK',
    value: '285%',
   },
   description:
    "Rapidly fires at the enemy, then uses the ultralight wires of all her drones to leap 5m behind the target. Deals Pierce DMG equal to N% of Ranged ATK to the enemy hit. After landing, gains [Camouflage: Stealth] for 3R. - [Camouflage: Stealth]: Enters Stealth and cannot be targeted by enemy skills. While in Stealth, the first attack made has 100% Crit Rate and {3,6,9,12,15,18,21,24,27,30}% increased Crit DMG.",
  },
 },
 rarityStages: {
  'EX': {
   strength: 7,
   technic: 15,
   intelligence: 9,
   vitality: 8,
   agility: 9,
   maxHp: 512,
   meleeAtk: 89,
   rangedAtk: 192,
   magicAtk: 115,
   evade: 128,
   apRecovery: 109,
   startingAp: 143
  },
  'EX 1': {
   strength: 7,
   technic: 16,
   intelligence: 9,
   vitality: 8,
   agility: 9,
   maxHp: 512,
   meleeAtk: 89,
   rangedAtk: 204,
   magicAtk: 115,
   evade: 128,
   apRecovery: 109,
   startingAp: 143
  },
  'EX 2': {
   strength: 7,
   technic: 16,
   intelligence: 9,
   vitality: 8,
   agility: 10,
   maxHp: 512,
   meleeAtk: 89,
   rangedAtk: 204,
   magicAtk: 115,
   evade: 140,
   apRecovery: 111,
   startingAp: 145
  },
  'EX 3': {
   strength: 7,
   technic: 17,
   intelligence: 9,
   vitality: 8,
   agility: 10,
   maxHp: 512,
   meleeAtk: 89,
   rangedAtk: 217,
   magicAtk: 115,
   evade: 140,
   apRecovery: 111,
   startingAp: 145
  },
  'EX 4': {
   strength: 7,
   technic: 17,
   intelligence: 9,
   vitality: 9,
   agility: 10,
   maxHp: 576,
   meleeAtk: 89,
   rangedAtk: 217,
   magicAtk: 115,
   evade: 140,
   apRecovery: 111,
   startingAp: 145
  },
  'EX 5': {
   strength: 7,
   technic: 18,
   intelligence: 9,
   vitality: 9,
   agility: 10,
   maxHp: 576,
   meleeAtk: 89,
   rangedAtk: 230,
   magicAtk: 115,
   evade: 140,
   apRecovery: 111,
   startingAp: 145
  },
  'EX 6': {
   strength: 7,
   technic: 19,
   intelligence: 9,
   vitality: 9,
   agility: 10,
   maxHp: 576,
   meleeAtk: 89,
   rangedAtk: 243,
   magicAtk: 115,
   evade: 140,
   apRecovery: 111,
   startingAp: 145
  },
 },
 heroId: 13,

  rarityStages: {
    'EX': {
      strength: 7,
      technic: 15,
      intelligence: 9,
      vitality: 8,
      agility: 9,
      maxHp: 512,
      meleeAtk: 89,
      rangedAtk: 192,
      magicAtk: 115,
      evade: 128,
      apRecovery: 109,
      startingAp: 143
    },
    'EX 1': {
      strength: 7,
      technic: 16,
      intelligence: 9,
      vitality: 8,
      agility: 9,
      maxHp: 512,
      meleeAtk: 89,
      rangedAtk: 204,
      magicAtk: 115,
      evade: 128,
      apRecovery: 109,
      startingAp: 143
    },
    'EX 2': {
      strength: 7,
      technic: 16,
      intelligence: 9,
      vitality: 8,
      agility: 10,
      maxHp: 512,
      meleeAtk: 89,
      rangedAtk: 204,
      magicAtk: 115,
      evade: 140,
      apRecovery: 111,
      startingAp: 145
    },
    'EX 3': {
      strength: 7,
      technic: 17,
      intelligence: 9,
      vitality: 8,
      agility: 10,
      maxHp: 512,
      meleeAtk: 89,
      rangedAtk: 217,
      magicAtk: 115,
      evade: 140,
      apRecovery: 111,
      startingAp: 145
    },
    'EX 4': {
      strength: 7,
      technic: 17,
      intelligence: 9,
      vitality: 9,
      agility: 10,
      maxHp: 576,
      meleeAtk: 89,
      rangedAtk: 217,
      magicAtk: 115,
      evade: 140,
      apRecovery: 111,
      startingAp: 145
    },
    'EX 5': {
      strength: 7,
      technic: 18,
      intelligence: 9,
      vitality: 9,
      agility: 10,
      maxHp: 576,
      meleeAtk: 89,
      rangedAtk: 230,
      magicAtk: 115,
      evade: 140,
      apRecovery: 111,
      startingAp: 145
    },
    'EX 6': {
      strength: 7,
      technic: 19,
      intelligence: 9,
      vitality: 9,
      agility: 10,
      maxHp: 576,
      meleeAtk: 89,
      rangedAtk: 243,
      magicAtk: 115,
      evade: 140,
      apRecovery: 111,
      startingAp: 145
    },
  },
};

// Validate and sanitize the character data
const validation = validateCharacterData(rawArahaData);
if (!validation.isValid) {
 throw new Error(`Character data validation failed: ${validation.errors.join(', ')}`);
}

// Export sanitized character data
export const arahaData = sanitizeCharacterData(rawArahaData);

// Highlighting terms for this character - optimized to prevent ReDoS attacks
const rawHighlightPatterns = {
 damage: /\b(?:\d{1,3}%\s+of\s+\w{3,15}\s+ATK|\d{1,3}%\s+as\s+\w{3,15}\s+DMG|\w{3,15}\s+DMG)\b/gi,
 effects: /\[([^[\]]{1,150})]/g,
 buffsDebuffs:
  /\b(?:Bulls-eye|Sharp\s+Eyes|Reactive\s+Support\s+Snipe|Camouflage:\s+Stealth|Support\s+Ready|Intimidated|ARTEMIS:\s+Scan\s+Battlefield|Rapid\s+Covert\s+Maneuver|stealth|hidden|counterattack|support\s+counterattack|unable\s+to\s+counterattack|phantom\s+menace|ghost)\b/gi,
 percentages: /\b(\d{1,3}%)\b/g,
 statChanges:
  /\b(?:reduces?|increases?|decreases?|gains?|grants?)\s+(?:\w{1,15}\s+){0,5}by\s+(\d{1,3}%?)\b/gi,
 keywords:
  /\b(?:Wood\s+Elf|sniper\s+rifle|drone|optical\s+function|ultra-lightweight\s+wires|Bureau\s+of\s+Rift\s+Management|Vanguard|Discover|Rift\s+Crisis|Oblivia|flawless\s+aim|12m\s+away|straight\s+line|3m\s+radius|designated\s+location|AI\s+ARTEMIS|mobility\s+drone|overload|JK220\s+Artemis)\b/gi,
 attributes:
  /\b(?:AP|Ranged\s+ATK|Pierce|Physical|Slash|Crush|Heat|Cold|Electric|Immaterial|Poison|ACC|SPD|CRIT\s+rate|CRIT\s+DMG|HP|Max\s+HP|Counterattack\s+DMG|Support\s+Counterattack\s+DMG|shield|ATK|Weapon\s+Ranged\s+ATK|critical\s+damage)\b/gi,
};

// Export sanitized highlighting patterns
export const arahaHighlighting = sanitizeHighlightPatterns(rawHighlightPatterns);

// SEO metadata
export const arahaSEO = {
 title: 'Araha - Horizon Walker Character Guide',
 description:
  'Complete guide for Araha, an SS rarity Wood Elf Sniper character in Horizon Walker. Expert marksman and drone user specializing in stealth operations and support fire.',
 keywords: [
  'Araha',
  'Horizon Walker',
  'SS rarity',
  'sniper',
  'wood elf',
  'ranged damage',
  'pierce damage',
  'stealth',
  'support fire',
  'drone user',
  'counter attack',
  'wire maneuver',
  'EX rifle',
  'JK220 Artemis',
  'signature weapon',
  'guide',
  'stats',
  'build',
 ],
};
