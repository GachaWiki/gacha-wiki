// Character data: constantia
// Auto-generated from game data (hero_1.xml + hero_group.xml)

export const info = {
  "slug": "constantia",
  "name": "Constantia",
  "displayName": "Constantia",
  "baseName": "Constantia",
  "title": null,
  "rarity": "SR",
  "element": "Water",
  "role": "Support",
  "attackType": "Physical",
  "position": {
    "roman": "III",
    "number": 3
  },
  "actionSpeed": "Slow",
  "range": 520,
  "weaponType": "Throw",
  "skillTypes": [
    "Buff"
  ],
  "image": "Constantia",
  "introduction": "Back Row、Physical、Support",
  "profile": {
    "height": "160cm",
    "bust": "105cm (K Cup)",
    "waist": "62cm",
    "hips": "95cm"
  },
  "credits": {
    "illustration": {
      "japanese": "Q-Gaku",
      "romanized": ""
    },
    "voice": {
      "japanese": "三十三七",
      "romanized": ""
    }
  },
  "obtain": {
    "type": "permanent",
    "source": "Standard Banner"
  },
  "characterId": 2025
};


export const skills = {
  "skills": [
    {
      "slot": 2,
      "name": "Sestertius’s Weight",
      "icon": "skill001/skill0019",
      "description": "Applies Physical Attack 12%+25 UP to all allies for 8 seconds and Magic Attack 12%+25 UP for 8 seconds",
      "descriptionLv1": "Applies Physical Attack 12%+25 UP to all allies for 8 seconds and Magic Attack 12%+25 UP for 8 seconds",
      "descriptionLv90": "Applies Physical Attack 12%+295 UP to all allies for 8 seconds and Magic Attack 12%+295 UP for 8 seconds",
      "target": "All Allies",
      "castTime": 1.58,
      "damageScaling": null,
      "baseDamage": null,
      "levelGrowth": null,
      "lvl1": null,
      "lvl90": null,
      "effects": [
        "Physical Attack + Lv2",
        "Magic Attack + Lv2"
      ],
      "buffEffects": [
        {
          "name": "Physical Attack + Lv2",
          "value": 25,
          "type": "flat",
          "duration": 8,
          "levelGrowth": 3.0
        },
        {
          "name": "Magic Attack + Lv2",
          "value": 25,
          "type": "flat",
          "duration": 8,
          "levelGrowth": 3.0
        }
      ],
      "duration": 8
    },
    {
      "slot": 3,
      "name": "Denarius’s Stride",
      "icon": "skill001/skill0019",
      "description": "Applies Action Speed 11%UP to all allies for 10 seconds and Accuracy 7 UP for 10 seconds",
      "descriptionLv1": "Applies Action Speed 11%UP to all allies for 10 seconds and Accuracy 7 UP for 10 seconds",
      "descriptionLv90": "Applies Action Speed 11%UP to all allies for 10 seconds and Accuracy 14 UP for 10 seconds",
      "target": "All Allies",
      "castTime": 1.58,
      "damageScaling": null,
      "baseDamage": null,
      "levelGrowth": null,
      "lvl1": null,
      "lvl90": null,
      "effects": [
        "Action Speed + Lv2",
        "Accuracy + Lv2"
      ],
      "buffEffects": [
        {
          "name": "Action Speed + Lv2",
          "value": 11,
          "type": "flat",
          "duration": 10
        },
        {
          "name": "Accuracy + Lv2",
          "value": 7,
          "type": "flat",
          "duration": 10,
          "levelGrowth": 0.08
        }
      ],
      "duration": 10
    }
  ],
  "ultimate": [
    {
      "rank": 1,
      "name": "Aureus’s Radiance",
      "icon": "skill001/skill0020_1",
      "description": "Applies Magic DefenseUP(LV 1) to all allies for 10 seconds and Physical Defense UP(LV 1) for 10 seconds",
      "effect": "0% + 0",
      "buffEffects": [
        {
          "name": "Magic Defense+ Ultimate Lv1",
          "value": 150,
          "type": "flat",
          "duration": 10
        },
        {
          "name": "Physical Defense + Ultimate Lv1",
          "value": 150,
          "type": "flat",
          "duration": 10
        }
      ]
    },
    {
      "rank": 2,
      "name": "Aureus’s Radiance",
      "icon": "skill001/skill0020_2",
      "description": "Applies Magic DefenseUP(LV 2) to all allies for 10 seconds and Physical Defense UP(LV 2) for 10 seconds",
      "effect": "0% + 0",
      "buffEffects": [
        {
          "name": "Magic Defense+ Ultimate Lv2",
          "value": 250,
          "type": "flat",
          "duration": 10
        },
        {
          "name": "Physical Defense + Ultimate Lv2",
          "value": 250,
          "type": "flat",
          "duration": 10
        }
      ]
    },
    {
      "rank": 3,
      "name": "Aureus’s Radiance",
      "icon": "skill001/skill0020_3",
      "description": "Applies Magic DefenseUP(LV 3) to all allies for 10 seconds and Physical Defense UP(LV 3) for 10 seconds",
      "effect": "0% + 0",
      "buffEffects": [
        {
          "name": "Magic Defense+ Ultimate Lv3",
          "value": 300,
          "type": "flat",
          "duration": 10
        },
        {
          "name": "Physical Defense + Ultimate Lv3",
          "value": 300,
          "type": "flat",
          "duration": 10
        }
      ]
    },
    {
      "rank": 4,
      "name": "Aureus’s Radiance",
      "icon": "skill001/skill0020_4",
      "description": "Applies Magic DefenseUP(LV 4) to all allies for 10 seconds and Physical Defense UP(LV 4) for 10 seconds",
      "effect": "0% + 0",
      "buffEffects": [
        {
          "name": "Magic Defense+ Ultimate Lv4",
          "value": 350,
          "type": "flat",
          "duration": 10
        },
        {
          "name": "Physical Defense + Ultimate Lv4",
          "value": 350,
          "type": "flat",
          "duration": 10
        }
      ]
    },
    {
      "rank": 5,
      "name": "Aureus’s Radiance",
      "icon": "skill001/skill0020_5",
      "description": "Applies Magic DefenseUP(LV 5) to all allies for 10 seconds and Physical Defense UP(LV 5) for 10 seconds",
      "effect": "0% + 0",
      "buffEffects": [
        {
          "name": "Magic Defense+ Ultimate Lv5",
          "value": 400,
          "type": "flat",
          "duration": 10
        },
        {
          "name": "Physical Defense + Ultimate Lv5",
          "value": 400,
          "type": "flat",
          "duration": 10
        }
      ]
    }
  ],
  "passives": [
    {
      "slot": 1,
      "name": "Action Speed +, Block+",
      "icon": "skill001/skill1003",
      "description": "Gain Action Speed UP(Medium), Block UP(Medium)",
      "effect": "Action Speed + (+10), Block+ (+20)",
      "effectValues": [
        {
          "name": "Action Speed +",
          "value": 10,
          "type": "flat",
          "gameText": "Action Speed UP (Medium)"
        },
        {
          "name": "Block+",
          "value": 20,
          "type": "flat",
          "gameText": "Block UP (Medium)"
        }
      ]
    },
    {
      "slot": 2,
      "name": "Max HP +, Physical Defense +",
      "icon": "skill001/skill1007",
      "description": "Front Row allies receive Max HP UP(Tiny) and Physical Defense UP(Small)",
      "effect": "Max HP + (+955), Physical Defense + (+70)",
      "effectValues": [
        {
          "name": "Max HP +",
          "value": 955,
          "type": "flat",
          "gameText": "Max HP UP (Tiny)"
        },
        {
          "name": "Physical Defense +",
          "value": 70,
          "type": "flat",
          "gameText": "Physical Defense UP (Small)"
        }
      ]
    }
  ],
  "name": "Constantia",
  "id": 2025,
  "rarity": "SR",
  "element": "Water",
  "role": "Support",
  "tags": [
    "Buff"
  ],
  "baseStats": {
    "HP": 1831,
    "ATK": 240,
    "MATK": 144,
    "DEF": 326,
    "MDEF": 130
  },
  "skillRotation": {
    "opening": "Skill3 → Skill2 → Basic",
    "loop": "Basic → Basic → Basic → Skill3 → Basic → Basic → Skill2 → Basic → Basic"
  },
  "basicAttack": {
    "icon": "skill001/skill0001",
    "type": "Physical",
    "scaling": "110% ATK",
    "speedLabel": "Slow",
    "speedValue": "1.11"
  },
  "slug": "constantia"
};

export const stats = {
  "id": "constantia",
  "characterId": 2025,
  "name": "Constantia",
  "rarity": "SR",
  "element": "水",
  "weapon": "",
  "role": "Support",
  "tags": [
    "Buff"
  ],
  "baseStats": {
    "hp": {
      "base": 1831,
      "lv90": 9155
    },
    "atk": {
      "base": 240,
      "lv90": 1201
    },
    "matk": {
      "base": 144,
      "lv90": 720
    },
    "def": {
      "base": 326,
      "lv90": 652
    },
    "mdef": {
      "base": 130,
      "lv90": 260
    },
    "accuracy": {
      "base": 60,
      "lv90": 99
    },
    "block": {
      "base": 40,
      "lv90": 120
    },
    "physCrit": {
      "base": 287,
      "lv90": 459
    },
    "magicCrit": {
      "base": 172,
      "lv90": 275
    },
    "hpRegen": {
      "base": 91,
      "lv90": 319
    },
    "mpRegen": {
      "base": 56,
      "lv90": 225
    },
    "healPwr": {
      "base": 117,
      "lv90": 293
    },
    "mpCharge": {
      "base": 98,
      "lv90": 98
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
      "HP": 549,
      "ATK": 72,
      "Block": 12,
      "MP Charge": 9
    },
    "lb2": {
      "HP": 632,
      "ATK": 83,
      "Accuracy": 13,
      "Block": 14
    },
    "lb3": {
      "HP": 742,
      "ATK": 97,
      "Block": 16,
      "MP Charge": 12
    },
    "lb4": {
      "HP": 824,
      "ATK": 108,
      "Accuracy": 17,
      "Block": 18
    },
    "lb5": {
      "HP": 1447,
      "ATK": 190,
      "DEF": 102,
      "MDEF": 24,
      "Heal Pwr": 27
    },
    "total": {
      "HP": 4194,
      "ATK": 550,
      "Block": 60,
      "MP Charge": 21,
      "Accuracy": 30,
      "DEF": 102,
      "MDEF": 24,
      "Heal Pwr": 27
    }
  },
  "gpAbility": {
    "gp1": {
      "MP Cost Down": 2
    },
    "gp2": {
      "MP Charge": 2,
      "MP Cost Down": 2
    },
    "gp3": {
      "MP Charge": 2,
      "MP Cost Down": 3
    },
    "gp4": {
      "MP Charge": 5,
      "MP Cost Down": 3
    },
    "gp5": {
      "MP Charge": 5,
      "MP Cost Down": 5
    },
    "gp6": {
      "MP Charge": 7,
      "MP Cost Down": 5
    },
    "gp7": {
      "MP Charge": 7,
      "MP Cost Down": 7
    },
    "gp8": {
      "MP Charge": 9,
      "MP Cost Down": 7
    },
    "gp9": {
      "MP Charge": 9,
      "MP Cost Down": 9
    },
    "gp10": {
      "MP Charge": 11,
      "MP Cost Down": 9
    },
    "total": {
      "MP Charge": 11,
      "MP Cost Down": 9
    }
  },
  "abilityGrade": {
    "g1": {
      "HP": 193,
      "ATK": 25,
      "Phys Crit": 6,
      "Accuracy": 9
    },
    "g2": {
      "HP": 231,
      "ATK": 30,
      "Phys Crit": 7,
      "Block": 13
    },
    "g3": {
      "HP": 270,
      "ATK": 35,
      "Phys Crit": 8,
      "Accuracy": 12
    },
    "g4": {
      "HP": 308,
      "ATK": 40,
      "Phys Crit": 10,
      "Block": 17
    },
    "g5": {
      "HP": 347,
      "ATK": 46,
      "Phys Crit": 11,
      "MP Charge": 8
    },
    "g6": {
      "HP": 386,
      "ATK": 51,
      "Phys Crit": 12,
      "Accuracy": 18
    },
    "g7": {
      "HP": 424,
      "ATK": 56,
      "Phys Crit": 13,
      "Block": 23
    },
    "g8": {
      "HP": 463,
      "ATK": 61,
      "Phys Crit": 15,
      "Accuracy": 21
    },
    "g9": {
      "HP": 501,
      "ATK": 66,
      "Phys Crit": 16,
      "Block": 27
    },
    "g10": {
      "HP": 540,
      "ATK": 71,
      "Phys Crit": 17,
      "MP Charge": 13
    },
    "total": {
      "HP": 540,
      "ATK": 71,
      "Phys Crit": 17,
      "MP Charge": 13
    }
  },
  "passiveAbilities": [
    {
      "grade": 1,
      "MP Regen": 5
    },
    {
      "grade": 2,
      "DEF": 17
    },
    {
      "grade": 3,
      "MP Regen": 7
    },
    {
      "grade": 4,
      "DEF": 22
    },
    {
      "grade": 5,
      "MP Regen": 8
    },
    {
      "grade": 6,
      "DEF": 28
    },
    {
      "grade": 7,
      "MP Regen": 10
    },
    {
      "grade": 8,
      "DEF": 34
    },
    {
      "grade": 9,
      "MP Regen": 12
    },
    {
      "grade": 10,
      "DEF": 39
    },
    {
      "grade": 11,
      "MP Regen": 13
    }
  ]
};;;;;;;;;;
