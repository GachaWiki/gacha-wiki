// Character data: boob-shaking-cheerleader-ashley
// Auto-generated from game data (hero_1.xml + hero_group.xml)

export const info = {
  "slug": "boob-shaking-cheerleader-ashley",
  "name": "Boob-Shaking Cheerleader: Ashley",
  "displayName": "Boob-Shaking Cheerleader: Ashley",
  "baseName": "Ashley",
  "title": "Boob-Shaking Cheerleader",
  "rarity": "SSR",
  "element": "Fire",
  "role": "Support",
  "attackType": "Physical",
  "position": {
    "roman": "II",
    "number": 2
  },
  "actionSpeed": "Fast",
  "range": 400,
  "weaponType": "Throw",
  "skillTypes": [
    "Buff",
    "MP Recovery"
  ],
  "image": "Ashley",
  "introduction": "Middle Row、Physical、Support",
  "profile": {
    "height": "153cm",
    "bust": "98cm (H Cup)",
    "waist": "62cm",
    "hips": "89cm"
  },
  "credits": {
    "illustration": {
      "japanese": "たかしな浅妃",
      "romanized": ""
    },
    "voice": {
      "japanese": "羽生羽見",
      "romanized": ""
    }
  },
  "obtain": {
    "type": "unreleased",
    "source": "Not released on EN yet",
    "detail": "JP server: \"Smiles for Pueria\" Event Summon"
  },
  "characterId": 2210
};


export const skills = {
  "skills": [
    {
      "slot": 2,
      "name": "St and up yell！",
      "icon": "skill001/skill0019",
      "description": "All allies 10s Hit-Based Healing Shield (30%+40, restores 40%, 4 hit(s)) and Block 11 UP for 10 seconds, 3%damage taken reduction(stackable up to 15%)",
      "descriptionLv1": "All allies 10s Hit-Based Healing Shield (30%+40, restores 40%, 4 hit(s)) and Block 11 UP for 10 seconds, 3%damage taken reduction(stackable up to 15%)",
      "descriptionLv90": "All allies 10s Hit-Based Healing Shield (30%+40, restores 40%, 3604 hit(s)) and Block 23 UP for 10 seconds, 3%damage taken reduction(stackable up to 15%)",
      "target": "All Allies",
      "castTime": 0.85,
      "damageScaling": null,
      "baseDamage": null,
      "levelGrowth": null,
      "lvl1": null,
      "lvl90": null,
      "effects": [
        "Hit-Based Healing Shield Lv5",
        "Block+ Lv4",
        "Damage UP"
      ],
      "buffEffects": [
        {
          "name": "Hit-Based Healing Shield Lv5",
          "value": 30,
          "type": "percent",
          "duration": 10,
          "flatValue": 4,
          "flatGrowth": 40.0
        },
        {
          "name": "Block+ Lv4",
          "value": 11,
          "type": "flat",
          "duration": 10,
          "levelGrowth": 0.13
        },
        {
          "name": "Damage UP",
          "value": 9999,
          "type": "percent",
          "duration": 9999
        }
      ],
      "duration": 9999
    },
    {
      "slot": 3,
      "name": "Go for it！",
      "icon": "skill001/skill0019",
      "description": "All allies 10s Action Speed 17%UP and Accuracy 11 UP for 10 seconds, 10000 Damage UP(stackable up to 50000)",
      "descriptionLv1": "All allies 10s Action Speed 17%UP and Accuracy 11 UP for 10 seconds, 10000 Damage UP(stackable up to 50000)",
      "descriptionLv90": "All allies 10s Action Speed 17%UP and Accuracy 23 UP for 10 seconds, 10000 Damage UP(stackable up to 50000)",
      "target": "All Allies",
      "castTime": 0.85,
      "damageScaling": null,
      "baseDamage": null,
      "levelGrowth": null,
      "lvl1": null,
      "lvl90": null,
      "effects": [
        "Action Speed + Lv4",
        "Accuracy + Lv4",
        "Shield"
      ],
      "buffEffects": [
        {
          "name": "Action Speed + Lv4",
          "value": 17,
          "type": "flat",
          "duration": 10
        },
        {
          "name": "Accuracy + Lv4",
          "value": 11,
          "type": "flat",
          "duration": 10,
          "levelGrowth": 0.13
        },
        {
          "name": "Shield",
          "value": 9999,
          "type": "percent",
          "duration": 9999
        }
      ],
      "duration": 9999
    }
  ],
  "ultimate": [
    {
      "rank": 1,
      "name": "Ardent．The．Victory",
      "icon": "skill001/skill0019",
      "description": "All allies 10s Physical Critical DamageUP(LV 1) and Magic Critical DamageUP(LV 1) for 10 seconds, 10s Damage UP(LV 1)",
      "effect": "300% + 0",
      "buffEffects": [
        {
          "name": "Physical Critical Damage+ Ultimate Lv1",
          "value": 250,
          "type": "percent",
          "duration": 10
        },
        {
          "name": "Magic Critical Damage+ Ultimate Lv1",
          "value": 250,
          "type": "flat",
          "duration": 10
        },
        {
          "name": "Damage + Ultimate Lv1",
          "value": 10,
          "type": "percent",
          "duration": 10
        }
      ]
    },
    {
      "rank": 2,
      "name": "Ardent．The．Victory",
      "icon": "skill001/skill0019",
      "description": "All allies 10s Physical Critical DamageUP(LV 2) and Magic Critical DamageUP(LV 2) for 10 seconds, 10s Damage UP(LV 2)",
      "effect": "300% + 0",
      "buffEffects": [
        {
          "name": "Physical Critical Damage+ Ultimate Lv2",
          "value": 325,
          "type": "percent",
          "duration": 10
        },
        {
          "name": "Magic Critical Damage+ Ultimate Lv2",
          "value": 325,
          "type": "flat",
          "duration": 10
        },
        {
          "name": "Damage + Ultimate Lv2",
          "value": 13,
          "type": "percent",
          "duration": 10
        }
      ]
    },
    {
      "rank": 3,
      "name": "Ardent．The．Victory",
      "icon": "skill001/skill0019",
      "description": "All allies 10s Physical Critical DamageUP(LV 3) and Magic Critical DamageUP(LV 3) for 10 seconds, 10s Damage UP(LV 3)",
      "effect": "300% + 0",
      "buffEffects": [
        {
          "name": "Physical Critical Damage+ Ultimate Lv3",
          "value": 400,
          "type": "percent",
          "duration": 10
        },
        {
          "name": "Magic Critical Damage+ Ultimate Lv3",
          "value": 400,
          "type": "flat",
          "duration": 10
        },
        {
          "name": "Damage + Ultimate Lv3",
          "value": 16,
          "type": "percent",
          "duration": 10
        }
      ]
    },
    {
      "rank": 4,
      "name": "Ardent．The．Victory",
      "icon": "skill001/skill0019",
      "description": "All allies 10s Physical Critical DamageUP(LV 4) and Magic Critical DamageUP(LV 4) for 10 seconds, 10s Damage UP(LV 4)",
      "effect": "300% + 0",
      "buffEffects": [
        {
          "name": "Physical Critical Damage+ Ultimate Lv4",
          "value": 450,
          "type": "percent",
          "duration": 10
        },
        {
          "name": "Magic Critical Damage+ Ultimate Lv4",
          "value": 450,
          "type": "flat",
          "duration": 10
        },
        {
          "name": "Damage + Ultimate Lv4",
          "value": 18,
          "type": "percent",
          "duration": 10
        }
      ]
    },
    {
      "rank": 5,
      "name": "Ardent．The．Victory",
      "icon": "skill001/skill0019",
      "description": "All allies 10s Physical Critical DamageUP(LV 5) and Magic Critical DamageUP(LV 5) for 10 seconds, 10s Damage UP(LV 5)",
      "effect": "300% + 0",
      "buffEffects": [
        {
          "name": "Physical Critical Damage+ Ultimate Lv5",
          "value": 500,
          "type": "percent",
          "duration": 10
        },
        {
          "name": "Magic Critical Damage+ Ultimate Lv5",
          "value": 500,
          "type": "flat",
          "duration": 10
        },
        {
          "name": "Damage + Ultimate Lv5",
          "value": 20,
          "type": "percent",
          "duration": 10
        }
      ]
    }
  ],
  "passives": [
    {
      "slot": 1,
      "name": "Debuff Resistance+, MP Recovery",
      "icon": "skill001/skill1003",
      "description": "Gain Debuff Resistance UP(Small), after casting a skill, self MP Recovery 30",
      "effect": "MP Recovery (+30%)",
      "effectValues": [
        {
          "name": "MP Recovery",
          "value": 30,
          "type": "percent",
          "gameText": "MP Recovery"
        }
      ]
    },
    {
      "slot": 2,
      "name": "Max HP +, Action Speed +",
      "icon": "skill001/skill1001",
      "description": "Before casting an ultimate, all allies gain 4% Max HP UP(stackable up to 20%), 5% Action Speed UP stackable up to 15%",
      "effect": "HP",
      "effectValues": []
    }
  ],
  "name": "Boob-Shaking Cheerleader: Ashley",
  "id": 2210,
  "rarity": "SSR",
  "element": "Fire",
  "role": "Support",
  "tags": [
    "Buff",
    "MP Recovery"
  ],
  "baseStats": {
    "HP": 2926,
    "ATK": 221,
    "MATK": 132,
    "DEF": 35,
    "MDEF": 14
  },
  "skillRotation": {
    "opening": "Skill3 → Skill2 → Basic",
    "loop": "Basic → Basic → Basic → Skill3 → Skill2 → Basic → Basic → Basic"
  },
  "basicAttack": {
    "icon": "skill001/skill0001",
    "type": "Physical",
    "scaling": "120% ATK",
    "speedLabel": "Fast",
    "speedValue": "0.55"
  },
  "slug": "boob-shaking-cheerleader-ashley"
};

export const stats = {
  "id": "boob-shaking-cheerleader-ashley",
  "characterId": 2210,
  "name": "【Boob-Shaking Cheerleader】Ashley",
  "rarity": "SSR",
  "element": "火",
  "weapon": "",
  "role": "Support",
  "tags": [
    "Buff",
    "MP Recovery"
  ],
  "baseStats": {
    "hp": {
      "base": 2926,
      "lv90": 14632
    },
    "atk": {
      "base": 221,
      "lv90": 1106
    },
    "matk": {
      "base": 132,
      "lv90": 663
    },
    "def": {
      "base": 35,
      "lv90": 70
    },
    "mdef": {
      "base": 14,
      "lv90": 28
    },
    "accuracy": {
      "base": 60,
      "lv90": 99
    },
    "block": {
      "base": 55,
      "lv90": 165
    },
    "physCrit": {
      "base": 207,
      "lv90": 331
    },
    "magicCrit": {
      "base": 124,
      "lv90": 198
    },
    "hpRegen": {
      "base": 146,
      "lv90": 511
    },
    "mpRegen": {
      "base": 59,
      "lv90": 237
    },
    "healPwr": {
      "base": 100,
      "lv90": 250
    },
    "mpCharge": {
      "base": 56,
      "lv90": 56
    },
    "hpDrain": {
      "base": 0,
      "lv90": 0
    },
    "mpCostDown": {
      "base": 0,
      "lv90": 0
    }
  },
  "limitBreak": {
    "lb1": {
      "HP": 878,
      "ATK": 66,
      "Block": 17,
      "MP Charge": 5
    },
    "lb2": {
      "HP": 1010,
      "ATK": 76,
      "Accuracy": 13,
      "Block": 19
    },
    "lb3": {
      "HP": 1185,
      "ATK": 90,
      "Block": 22,
      "MP Charge": 7
    },
    "lb4": {
      "HP": 1317,
      "ATK": 100,
      "Accuracy": 17,
      "Block": 25
    },
    "lb5": {
      "HP": 2708,
      "ATK": 189,
      "DEF": 11,
      "MDEF": 3,
      "Heal Pwr": 19
    },
    "total": {
      "HP": 7098,
      "ATK": 521,
      "Block": 83,
      "MP Charge": 12,
      "Accuracy": 30,
      "DEF": 11,
      "MDEF": 3,
      "Heal Pwr": 19
    }
  },
  "gpAbility": {
    "gp1": {
      "Block": 3
    },
    "gp2": {
      "Block": 3,
      "MP Cost Down": 3
    },
    "gp3": {
      "Block": 7,
      "MP Cost Down": 3
    },
    "gp4": {
      "Block": 7,
      "MP Cost Down": 5
    },
    "gp5": {
      "Block": 10,
      "MP Cost Down": 5
    },
    "gp6": {
      "Block": 10,
      "MP Cost Down": 6
    },
    "gp7": {
      "Block": 13,
      "MP Cost Down": 6
    },
    "gp8": {
      "Block": 13,
      "MP Cost Down": 7
    },
    "gp9": {
      "Block": 16,
      "MP Cost Down": 7
    },
    "gp10": {
      "Block": 16,
      "MP Cost Down": 8
    },
    "total": {
      "Block": 16,
      "MP Cost Down": 8
    }
  },
  "abilityGrade": {
    "g1": {
      "HP": 308,
      "ATK": 23,
      "Phys Crit": 4,
      "Accuracy": 9
    },
    "g2": {
      "HP": 370,
      "ATK": 28,
      "Phys Crit": 5,
      "Block": 17
    },
    "g3": {
      "HP": 431,
      "ATK": 33,
      "Phys Crit": 6,
      "Accuracy": 12
    },
    "g4": {
      "HP": 493,
      "ATK": 37,
      "Phys Crit": 7,
      "Block": 23
    },
    "g5": {
      "HP": 555,
      "ATK": 42,
      "Phys Crit": 8,
      "MP Charge": 5
    },
    "g6": {
      "HP": 616,
      "ATK": 47,
      "Phys Crit": 9,
      "Accuracy": 18
    },
    "g7": {
      "HP": 678,
      "ATK": 51,
      "Phys Crit": 10,
      "Block": 32
    },
    "g8": {
      "HP": 739,
      "ATK": 56,
      "Phys Crit": 10,
      "Accuracy": 21
    },
    "g9": {
      "HP": 801,
      "ATK": 61,
      "Phys Crit": 11,
      "Block": 38
    },
    "g10": {
      "HP": 863,
      "ATK": 65,
      "Phys Crit": 12,
      "MP Charge": 7
    },
    "total": {
      "HP": 863,
      "ATK": 65,
      "Phys Crit": 12,
      "MP Charge": 7
    }
  },
  "passiveAbilities": [
    {
      "grade": 1,
      "MP Cost Down": 1
    },
    {
      "grade": 2,
      "HP": 263
    },
    {
      "grade": 3,
      "MP Cost Down": 1
    },
    {
      "grade": 4,
      "HP": 351
    },
    {
      "grade": 5,
      "MP Cost Down": 1
    },
    {
      "grade": 6,
      "HP": 439
    },
    {
      "grade": 7,
      "MP Cost Down": 1
    },
    {
      "grade": 8,
      "HP": 527
    },
    {
      "grade": 9,
      "MP Cost Down": 1
    },
    {
      "grade": 10,
      "HP": 615
    },
    {
      "grade": 11,
      "MP Cost Down": 1
    }
  ]
};;;;;;;;;
