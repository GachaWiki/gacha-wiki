// Dorothea Character Data - Horizon Walker
// Extracted from the game's decrypted data tables (Dec 3 2026 update, hero 72 released Nov 19 2026)
import {
  validateCharacterData,
  sanitizeCharacterData,
  sanitizeHighlightPatterns,
} from '../../../utils/horizon-walker/data-validation.js';

const rawDorotheaData = {
  name: "Dorothea",
  image: "Dorothea",
  rarity: "EX",
  cost: 5,
  tags: ["EX Rarity"],

  description: "Dorothea is an EX rarity hero with a deployment cost of 5, a Torta shaman who crushes enemies through her ancestor-summoning domain, converts her Slash DMG into Crush DMG, and chains transformed combo skills through [Extra Action].",

  stats: {
    // Primaries at max rarity raise (base + class rating increments), from game tables
    strength: '25',
    technic: '8',
    intelligence: '6',
    vitality: '19',
    agility: '9',

    maxHp: '1552',
    spd: '49',
    meleeAtk: '403',
    rangedAtk: '174',
    magicAtk: '82',
    startingAp: '170',
    apRecovery: '102',
    accuracy: '102',
    evade: '112',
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
    slashDef: '30',
    pierceDef: '30',
    crushDef: '30',
    heatDef: '0',
    coldDef: '0',
    electricDef: '0',
    immaterialDef: '0',
    poisonDef: '0',
    blockRate: '0',
  },

  profile: {
  "age": "35",
  "racial": "Torta",
  "homeland": "Noctis Nebula",
  "height": "188cm",
  "birthday": "October 14th",
  "bwhRatio": "122(P)-65-128"
},

  uniqueTraits: {
    spotMeAncestor: { name: 'Spot Me, Ancestor!', description: "Strength +5, Vitality +5. Weak Point Angle -70º Ignores Counterattacks until the end of the turn in which the skill is used." },
    torta: { name: 'Torta', description: 'Vitality +1, Evade -2%' },
    thrillOfBattle: { name: 'The Thrill of Battle', description: "Whenever an enemy is pushed or pulled, restores HP equal to 10% of your missing HP. Converts the Slash DMG dealt by 'Hide Splitter' and 'Predatory Range' into Crush DMG." },
    interested: { name: 'Interested', description: 'Special trait with no listed characteristics.' },
  },

  skills: {
    hideSplitter: {
      gameKey: "CuttingLeather",
      icon: "UI_SkillIcon_DoubleEdge_BA",
      name: "Hide Splitter",
      type: 'Skill',
      description: "Swings a deadly Torturas to deal Slash DMG equal to N% of Melee ATK to the enemy.",
    },
    predatoryRange: {
      gameKey: "PredatoryDistance",
      icon: "UI_SkillIcon_PredatoryDistance",
      name: "Predatory Range",
      type: 'Skill',
      description: "Throws a chained Torturas to pull the enemy closer. Deals Slash DMG equal to N% of Melee ATK and removes Counterattack. If the target is a large enemy, instead of pulling them closer, moves self to the front of the enemy.",
    },
    afflictPain: {
      gameKey: "Threatening",
      icon: "UI_SkillIcon_Threatening",
      name: "Afflict Pain",
      type: 'Skill',
      description: "Each time an attack is successfully made, has a {30,33,36,39,42,45,48,51,54,57}% chance to Taunt the target.",
    },
    domainOfTheCursedTree: {
      gameKey: "CursedTreeDomain",
      icon: "UI_SkillIcon_CursedTreeDomain",
      name: "Domain of the Cursed Tree",
      type: 'Skill',
      description: "Uses sorcery to create a mystical domain. Creates a cursed area with a 6m radius at the designated location. Applies [Blood Curse] to enemies within the area. During allies' turns, enemies attempting to leave the cursed area are repelled by a mysterious force and pulled back toward its center. [Blood Curse]: When pushed or pulled, takes Crush DMG equal to {400,440,480,520,560,600,640,680,720,760}% of the caster's Melee ATK. Then gains [Blood Eagle]. [Blood Eagle]: Increases SPD by 100%. 'Hide Splitter', 'Predatory Range', and 'Domain of the Cursed Tree' are replaced with 'Opening Lariat', 'Soul Shock', and 'Storm Barrage', respectively. The transformed skills retain the levels of the original skills. 'Curse Reaping' becomes available. Opening Lariat Channels strength into the arm to deliver a powerful lariat. Charges to the designated location, dealing Crush DMG equal to {100,110,120,130,140,150,160,170,180,190}% of Melee ATK to all enemies along the path within a 1.5m radius. Also pushes all enemies along the path to the designated location. Large enemies cannot be pushed. Then gains 2 opportunities to act again through [Extra Action]. Until the end of the turn, 'Opening Lariat' is replaced with 'Big Boot Supreme'. Only the first [Extra Action] effect applied takes effect, and gaining additional [Extra Action] effects does not extend its duration. Big Boot Supreme Stomps down with full force. Charges 3.5m forward, dealing Crush DMG equal to {150,165,180,195,210,225,240,255,270,285}% of Melee ATK to all enemies along the path within a 1.5m radius. Also pushes all enemies along the path in one direction. Until the end of the turn, 'Big Boot Supreme' is replaced with 'Lethal Dropkick'. Lethal Dropkick Launches the entire body toward the enemy. Charges 4m forward, dealing Crush DMG equal to {200,220,240,260,280,300,320,340,360,380}% of Melee ATK to all enemies along the path within a 1.5m radius. Also pushes all enemies along the path in one direction. [#sepline]Soul Shock Snatches the souls of enemies. Deals Crush DMG equal to {80,88,96,104,112,120,128,136,144,152}% of Melee ATK to enemies within a 160º, 7m cone and pulls them closer. Then gains 1 opportunity to act again through [Extra Action]. Until the end of the turn, 'Soul Shock' is replaced with 'Deadly Sole Butt'. Only the first [Extra Action] effect applied takes effect, and gaining additional [Extra Action] effects does not extend its duration. Deadly Sole Butt Gathers strength, spins around, and delivers a powerful kick. Deals Crush DMG equal to {150,165,180,195,210,225,240,255,270,285}% of Melee ATK to enemies within a 3m*4m rectangular area in front. Also pushes all enemies along the path in one direction. [#sepline]Storm Barrage Together with the ancestors, pummels enemies to a pulp. Deals Crush DMG equal to {600,660,720,780,840,900,960,1020,1080,1140}% of Melee ATK. Then deals additional Crush DMG equal to {600,660,720,780,840,900,960,1020,1080,1140}% of Melee ATK and pushes enemies back. Curse Reaping Ends the effects of 'Domain of the Cursed Tree' and [Blood Eagle].",
    },
    grudgeAccumulation: {
      gameKey: "AccumulatedResentment",
      icon: "UI_SkillIcon_AccumulatedResentment",
      name: "Grudge Accumulation",
      type: 'Skill',
      description: "Each time an ally is hit, gains [Grudge Accumulation]. When using a skill other than Standby, gains [Muscle Hypertrophy] for 1R. [Grudge Accumulation]: Increases Melee ATK by {5,10,15,20,25,30,35,40,45,50}% and Crush Boost by {5,10,15,20,25,30,35,40,45,50}%. Stacks up to 100 times. [Muscle Hypertrophy]: Increases Melee ATK by {20,30,40,50,60,70,80,90,100,110}% and Crush Boost by {10,15,20,25,30,35,40,45,50,55}%. Stacks up to 5 times.",
    },
  },
  heroId: 72,

  weapon: {
    name: "Wail of the Vengeful Dead",
    flavor: "Perhaps it owes its extraordinary power to the bones that adorn it, taken from a strange beast unlike any found in heaven or on earth, slain by the very first shaman. This fearsome blunt weapon, said to reveal its full potential only to the most gifted shamans of the tribe, possesses the mysterious ability to harbor souls within itself. Even the fiercest warriors, who once charged into battle with thunderous war cries, and the enemies who fell by their hands could not resist the weapon's call. Yet the reasons their souls came to reside within it are very different. The defeated were bound to the weapon through death, while its former wielders willingly sealed away their own souls, yearning to experience the glory of battle even beyond the grave. And so, should someone arise who can fully harness this terrifying weapon's power, someone capable of calling forth the souls imprisoned within, those ancient warriors will gladly answer the summons. Eager to return to the battlefield once more, they stand ready to relive the glory of combat.",
    type: "Two-Handed Blunt",
    rarity: 'EX',
    image: "Weapon_FullIMG_TwoHandedMaul_ForDorothea",
    imageOnR2: true,
    maxLevel: 60,
    stats: {
      "Melee ATK (weapon)": "77",
      "Crush Boost (%)": "49%"
    },
    uniqueSkills: {
      unique: {
        name: "Unique: Vengeful Spirit's Gaze",
        type: 'Unique',
        description: "Increases SPD by {100,150,200,250,300}% during battle. On attack, applies [Vengeful Spirit's Curse] to the enemy for 3R. [Vengeful Spirit's Curse]: Reduces Crush DEF by {30,35,40,45,50}. Stacks up to 20 times.",
      },
      signature: {
        name: "Dorothea Signature: Land of Vengeful Spirits",
        type: 'Signature',
        description: "Gains 15 AP with each attack. At the start of any unit's turn, applies [Soul-Shackling Curse] to enemies affected by [Blood Curse] for 3R. [Soul-Shackling Curse]: Reduces Crush DEF by 200. Stacks up to 10 times.",
      },
    },
    levelStats: {
      "Melee ATK (weapon)": [12.1, 77.0],
      "Crush Boost (%)": [7.7, 49.0]
    },
    exLevels: {
      effects: [
        { name: "Increases SPD during battle", valuesByLevel: "100% / 150% / 200% / 250% / 300%" },
        { name: "Vengeful Spirit's Curse reduces Crush DEF", valuesByLevel: "30 / 35 / 40 / 45 / 50" },
      ],
    },
  },
  story: "Dorothea is one of the few shamans among the Tortans, a race renowned for their formidable warriors. Tortan shamans are chosen from among the tribe's warriors for their exceptional talent in sorcery. Blessed with both extraordinary physical strength and a natural gift for magic, Dorothea was overjoyed when she was selected to become a shaman. However, that joy quickly turned to despair when she learned the price of her newfound power: a curse that would prevent her from ever continuing her own bloodline. Perhaps it was the frustration of knowing she would grow old without ever marrying. Or perhaps it was the spirits of her shaman ancestors, who appeared whenever she practiced sorcery and threw hysterical fits over their own eternal spinsterhood. Whatever the cause, Dorothea's once merely mischievous personality gradually twisted into something far more unpleasant. Her increasingly unbearable temperament eventually drove the rest of her tribe to keep their distance. Even as the Day of Destruction approached, Dorothea remained deep in the remote Arctic reaches of the Noctis Nebula, summoning her ancestral spirits in a desperate attempt to negotiate her way out of the marriage curse. It was only much later that she discovered her tribe had abandoned her. With nothing but a note left behind by Osla, her niece and one of the few relatives who still cared enough to look out for her, Dorothea set off in search of an escape Rift. Along the way, she miraculously encountered Everette and her Highland Elves, eventually making her way to Earth alongside them. Upon arriving on Earth, Dorothea was delighted to discover that the presence of her ancestral spirits had vanished. Believing herself finally free of their interference, she wasted no time throwing herself into the search for a husband. Her newfound enthusiasm was short-lived, however. When she heard that Osla, who had sworn the very same oath as Dorothea, had somehow managed to get married, she immediately set off for the Federation.",
  rarityStages: {
    'EX': {
      strength: 19,
      technic: 8,
      intelligence: 6,
      vitality: 17,
      agility: 9,
      maxHp: 1427,
      meleeAtk: 322,
      rangedAtk: 174,
      magicAtk: 82,
      evade: 112,
      apRecovery: 102,
      startingAp: 170
    },
    'EX 1': {
      strength: 21,
      technic: 8,
      intelligence: 6,
      vitality: 17,
      agility: 9,
      maxHp: 1427,
      meleeAtk: 349,
      rangedAtk: 174,
      magicAtk: 82,
      evade: 112,
      apRecovery: 102,
      startingAp: 170
    },
    'EX 2': {
      strength: 22,
      technic: 8,
      intelligence: 6,
      vitality: 17,
      agility: 9,
      maxHp: 1427,
      meleeAtk: 362,
      rangedAtk: 174,
      magicAtk: 82,
      evade: 112,
      apRecovery: 102,
      startingAp: 170
    },
    'EX 3': {
      strength: 22,
      technic: 8,
      intelligence: 6,
      vitality: 18,
      agility: 9,
      maxHp: 1489,
      meleeAtk: 362,
      rangedAtk: 174,
      magicAtk: 82,
      evade: 112,
      apRecovery: 102,
      startingAp: 170
    },
    'EX 4': {
      strength: 23,
      technic: 8,
      intelligence: 6,
      vitality: 18,
      agility: 9,
      maxHp: 1489,
      meleeAtk: 376,
      rangedAtk: 174,
      magicAtk: 82,
      evade: 112,
      apRecovery: 102,
      startingAp: 170
    },
    'EX 5': {
      strength: 23,
      technic: 8,
      intelligence: 6,
      vitality: 19,
      agility: 9,
      maxHp: 1552,
      meleeAtk: 376,
      rangedAtk: 174,
      magicAtk: 82,
      evade: 112,
      apRecovery: 102,
      startingAp: 170
    },
    'EX 6': {
      strength: 25,
      technic: 8,
      intelligence: 6,
      vitality: 19,
      agility: 9,
      maxHp: 1552,
      meleeAtk: 403,
      rangedAtk: 174,
      magicAtk: 82,
      evade: 112,
      apRecovery: 102,
      startingAp: 170
    },
  },
};

// Sanitize and validate the character data
export const dorotheaData = sanitizeCharacterData(rawDorotheaData);
export const dorotheaSEO = {
  title: `Dorothea - Horizon Walker Character Guide`,
  description: `Complete guide for Dorothea, EX rarity 5 cost hero in Horizon Walker. Skills, traits, profile and team tips.`,
};

const rawHighlighting = {
  damage: /\b(?:\d{1,3}%\s+of\s+\w{3,15}\s+ATK|\d{1,3}%\s+as\s+\w{3,15}\s+DMG|\w{3,15}\s+DMG)\b/gi,
  effects: /\[([^\[\]]{1,150})\]/g,
  buffsDebuffs: /\b(?:shield|critical\s+hit|unavoidable|unblockable|counterattack|taunt|weakness\s+attack|buff|debuff|heal|recover|purification|extra\s+action)\b/gi,
  percentages: /\b(\d{1,3}%)\b/gi,
  keywords: /\b(?:reduces?|deals?|inflicts?|additional|equal\s+to|applies?|gains?|grants?|lasting|successful|activates?|increases?|decreases?|deployed|battle|allies|recovers?|defeated|duration|turn|start|end|rounds?|for\s+\d{1,3}\s+rounds?)\b/gi,
  attributes: /\b(?:AP|Magic\s+ATK|Immaterial|Physical|Slash|Pierce|Crush|Heat|Cold|Electric|Poison|Evasion|ATK|AP\s+recovery|all\s+ATK|DEF|max\s+HP|HP|Speed|Accuracy|Crit\s+Rate|Crit\s+DMG)\b/gi,
  searchableTerms: [
    "Dorothea",
    "EX",
    5,
    ...rawDorotheaData.tags,
  ],
  skillNames: Object.keys(rawDorotheaData.skills || {})
    .map(key => rawDorotheaData.skills[key]?.name)
    .filter(Boolean),
  traitNames: Object.keys(rawDorotheaData.uniqueTraits || {})
    .map(key => rawDorotheaData.uniqueTraits[key]?.name)
    .filter(Boolean),
};

export const dorotheaHighlighting = sanitizeHighlightPatterns(rawHighlighting);

export { rawDorotheaData };
