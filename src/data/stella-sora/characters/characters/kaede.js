// Kaede Character Data - Stella Sora
// Generated from live game tables (Dec 3 2026 patch, v2.2.0)

export const Kaede = {
  "id": 121,
  "name": "Kaede",
  "icon": "/stella/assets/Kaede.png",
  "portrait": "/stella/assets/Kaede_portrait.png",
  "background": "/stella/assets/Kaede_background.png",
  "description": "Petal Bloom's warm and dependable big sister. Threaten her family, though, and she won't hesitate to take up her Sword & Shield, showing just how fierce she can be.",
  "voiceActor": {
    "cn": "Su Ziwu",
    "cnLocalized": "苏子芜",
    "jp": "Ayaka Murata",
    "jpLocalized": "村田綾香"
  },
  "birthday": "10.21",
  "grade": 5,
  "element": "Ignis",
  "position": "Versatile",
  "attackType": "Melee",
  "style": "Steady",
  "faction": "Petal Bloom",
  "tags": [
    "Versatile",
    "Steady",
    "Petal Bloom"
  ],
  "dateEvents": [
    {
      "name": "A Sip of Adulthood",
      "icon": "DatingSPCG_121301",
      "clue": "Visit the Cave to unlock",
      "secondChoice": "Don't go any deeper. Stop here and take a rest."
    },
    {
      "name": "Crossed Stitches",
      "icon": "DatingSPCG_121302",
      "clue": "Visit the Market to unlock",
      "secondChoice": "Haven't been to that area yet."
    }
  ],
  "giftPreferences": {
    "loves": [
      "Chill Crushed Ice",
      "Cosmic Form",
      "Fragrant Ice Delight",
      "Gilded Ceramic Bowl",
      "Moonlit Companion",
      "Mystic Potion Kettle",
      "Porcelain Cup",
      "Star Eclipse",
      "Sweet Ice Furry"
    ],
    "hates": [
      "Blazing Wings",
      "Fiery Honeypot",
      "Love Candle"
    ]
  },
  "normalAttack": {
    "name": "Ember Barrage",
    "icon": "Icon/Skill/12101_Normal",
    "description": "Transforms the short sword to deal DMG multiple times.\u000bStrike 1: Deals <color=#fb8037>&Param1&</color> and <color=#fb8037>&Param2&</color> of ATK as Ignis Auto Attack DMG.\u000bStrike 2: Deals <color=#fb8037>&Param3&</color> of ATK as Ignis Auto Attack DMG.\u000bStrike 3: Deals <color=#fb8037>&Param4&</color> of ATK as Ignis Auto Attack DMG.",
    "shortDescription": "Transforms the short sword to deal DMG multiple times.",
    "params": [
      "39%/45%/51%/69%/74%/80%/91%/95%/100%/110%/118%/125%/132%",
      "43%/49%/56%/75%/81%/87%/99%/104%/109%/120%/129%/136%/144%",
      "48%/55%/63%/84%/91%/98%/111%/117%/123%/135%/145%/153%/162%",
      "51%/59%/66%/89%/96%/104%/118%/124%/130%/143%/153%/162%/171%"
    ],
    "hints": {}
  },
  "skill": {
    "name": "Crimson Slam",
    "icon": "Icon/Skill/12101_Skill_Main",
    "description": "Kaede fiercely bashes enemies with her shield, dealing <color=#fb8037>&Param2&</color> of ATK as AoE Ignis Skill DMG. The hit can trigger ##Ignis Mark#1016#, generating Flamebloom: deals <color=#fb8037>&Param5&</color> of ATK as AoE Ignis Mark DMG and applies ##Ember Stamen#4062#.\u000bWhen the shield attack deals DMG, Kaede gains ##Emberheat#4058#.\u000bAt 2 stacks of ##Emberheat#4058#, her next Main Skill is replaced with Crimson Slam: Blazing.\u000bWhen casting Crimson Slam: Blazing, Kaede raises her shield, gaining a shield equal to <color=#fb8037>&Param1&</color> of Max Base HP that lasts 8s, and fiercely bashes enemies, dealing <color=#fb8037>&Param3&</color> of ATK as AoE Ignis Skill DMG. She then unleashes Blazing Cleave on enemies, unfolding her greatsword for an all-out strike that deals <color=#fb8037>&Param4&</color> of ATK as AoE Ignis Auto Attack DMG.\u000bCasting Crimson Slam: Blazing converts all ##Emberheat#4058# into ##Searing Flame#4059#.",
    "shortDescription": "Kaede strikes enemies with her shield, and can trigger ##Ignis Mark#1016# to generate Flamebloom. Casting and dealing DMG multiple times enhances her next Main Skill.",
    "params": [
      "8.9%/10.2%/11.6%/15.6%/16.8%/18.1%/20.6%/21.6%/22.7%/25%/26.7%/28.3%/30%",
      "104%/120%/136%/183%/197%/212%/241%/254%/266%/293%/313%/332%/351%",
      "209%/240%/272%/366%/395%/424%/483%/508%/533%/585%/627%/664%/702%",
      "113%/129%/146%/197%/213%/228%/260%/273%/287%/315%/338%/358%/378%",
      "28%/36%/45%/53%/61%/70%/78%/86%/95%",
      "ATK",
      "-2%",
      "3"
    ],
    "hints": {
      "1016": {
        "id": 1016,
        "name": "Ignis Mark",
        "description": "The generic name for all Ignis Marks.\u000bWhen triggered by specific Ignis Trekkers' attacks, the status is removed, and a special effect is activated."
      },
      "4062": {
        "id": 4062,
        "name": "Ember Stamen"
      },
      "4058": {
        "id": 4058,
        "name": "Emberheat"
      },
      "4059": {
        "id": 4059,
        "name": "Searing Flame"
      }
    },
    "cooldown": "4s"
  },
  "supportSkill": {
    "name": "Ember Sanctuary",
    "icon": "Icon/Skill/12101_Skill_Support",
    "description": "Kaede throws her shield to protect the Main Trekker, applying ##Sanctuary#4060#.\u000bShe then turns to the Main Trekker's target and unleashes Crimson Lunge, dealing <color=#fb8037>&Param1&</color> of ATK as Ignis Auto Attack DMG.\u000bWhen ##Sanctuary#4060# is active, fires 1 Spark Wheel at the Main Trekker's target every 1.5s, dealing <color=#fb8037>&Param3&</color> of ATK as Ignis Skill DMG and applying ##Ignis Mark: Sacred Flame#2013#.",
    "shortDescription": "Kaede applies ##Sanctuary#4060# to the Main Trekker, then turns to the Main Trekker's target and unleashes Crimson Lunge on them.",
    "params": [
      "429%/493%/557%/750%/810%/870%/990%/1041%/1093%/1200%/1286%/1363%/1440%",
      "12",
      "57%/66%/74%/100%/108%/116%/132%/139%/146%/160%/171%/182%/192%"
    ],
    "hints": {
      "4060": {
        "id": 4060,
        "name": "Sanctuary"
      },
      "2013": {
        "id": 2013,
        "name": "Ignis Mark: Sacred Flame",
        "description": "Some Ignis characters apply a special status to the target for 10 sec.\u000bWhen triggered by specific Ignis characters' attacks, the status is removed, and a special effect is activated."
      }
    },
    "cooldown": "16s"
  },
  "ultimate": {
    "name": "Wheelspin Wildfire",
    "icon": "Icon/Skill/12101_Ultra",
    "description": "Kaede unfolds her shield and hurls it forward, dealing <color=#fb8037>&Param1&</color> of ATK as Ignis Ultimate DMG to enemies along its path.\u000bThe shield rapidly grows and drifts slowly onward, dealing <color=#fb8037>&Param2&</color> of ATK as Ignis Ultimate DMG every 0.5s for 8s.\u000bKaede then detonates the shield, dealing <color=#fb8037>&Param3&</color> of ATK as Ignis Ultimate DMG, and fires 4 Wheelblades at random enemies, dealing <color=#fb8037>&Param4&</color> of ATK as Ignis Ultimate DMG.",
    "shortDescription": "Kaede throws her shield at enemies, dealing DMG over time to enemies in a large area. After a brief delay, she detonates the shield and fires Wheelblades at enemies.",
    "params": [
      "88%/101%/114%/153%/166%/178%/202%/213%/224%/245%/263%/279%/295%",
      "51%/59%/66%/89%/96%/103%/118%/124%/130%/142%/153%/162%/171%",
      "135%/155%/175%/236%/254%/273%/311%/327%/343%/377%/404%/428%/452%",
      "43%/49%/56%/75%/81%/87%/99%/104%/109%/120%/129%/136%/144%"
    ],
    "hints": {},
    "cooldown": "30s",
    "energy": 285
  },
  "talents": [
    {
      "name": "Dependable Sister",
      "talents": [
        {
          "name": "Dependable Sister",
          "description": "When Kaede deals Skill DMG, increases the Ignis DMG taken by the target by <color=#0abec5>&Param1&</color> for &Param2&s, stacking up to &Param3& times.",
          "params": [
            "7%",
            "12",
            "4"
          ]
        },
        {
          "name": "ATK Enhancement",
          "description": "Increases Base ATK by <color=#0abec5>&Param1&</color>.",
          "params": [
            "50"
          ]
        },
        {
          "name": "DEF Enhancement",
          "description": "Increases Base DEF by <color=#0abec5>&Param1&</color>.",
          "params": [
            "10"
          ]
        },
        {
          "name": "HP Enhancement",
          "description": "Increases Base HP by <color=#0abec5>&Param1&</color>.",
          "params": [
            "575"
          ]
        },
        {
          "name": "ATK Enhancement",
          "description": "Increases ATK by <color=#0abec5>&Param1&</color>",
          "params": [
            "1.5%"
          ]
        },
        {
          "name": "Crit DMG Boost",
          "description": "Increases Crit DMG by <color=#0abec5>&Param1&</color>",
          "params": [
            "3%"
          ]
        },
        {
          "name": "ATK Enhancement",
          "description": "Increases Base ATK by <color=#0abec5>&Param1&</color>.",
          "params": [
            "50"
          ]
        },
        {
          "name": "DEF Enhancement",
          "description": "Increases Base DEF by <color=#0abec5>&Param1&</color>.",
          "params": [
            "10"
          ]
        },
        {
          "name": "HP Enhancement",
          "description": "Increases Base HP by <color=#0abec5>&Param1&</color>.",
          "params": [
            "575"
          ]
        },
        {
          "name": "ATK Enhancement",
          "description": "Increases ATK by <color=#0abec5>&Param1&</color>",
          "params": [
            "1.5%"
          ]
        },
        {
          "name": "Crit DMG Boost",
          "description": "Increases Crit DMG by <color=#0abec5>&Param1&</color>",
          "params": [
            "3%"
          ]
        }
      ]
    },
    {
      "name": "A Tipsy Midnight",
      "talents": [
        {
          "name": "A Tipsy Midnight",
          "description": "If the Main Trekker has a shield, increases all of Kaede's DMG multipliers by <color=#0abec5>&Param1&</color>.",
          "params": [
            "21%"
          ]
        },
        {
          "name": "ATK Enhancement",
          "description": "Increases Base ATK by <color=#0abec5>&Param1&</color>.",
          "params": [
            "50"
          ]
        },
        {
          "name": "DEF Enhancement",
          "description": "Increases Base DEF by <color=#0abec5>&Param1&</color>.",
          "params": [
            "10"
          ]
        },
        {
          "name": "HP Enhancement",
          "description": "Increases Base HP by <color=#0abec5>&Param1&</color>.",
          "params": [
            "575"
          ]
        },
        {
          "name": "ATK Enhancement",
          "description": "Increases ATK by <color=#0abec5>&Param1&</color>",
          "params": [
            "1.5%"
          ]
        },
        {
          "name": "Crit DMG Boost",
          "description": "Increases Crit DMG by <color=#0abec5>&Param1&</color>",
          "params": [
            "3%"
          ]
        },
        {
          "name": "ATK Enhancement",
          "description": "Increases Base ATK by <color=#0abec5>&Param1&</color>.",
          "params": [
            "50"
          ]
        },
        {
          "name": "DEF Enhancement",
          "description": "Increases Base DEF by <color=#0abec5>&Param1&</color>.",
          "params": [
            "10"
          ]
        },
        {
          "name": "HP Enhancement",
          "description": "Increases Base HP by <color=#0abec5>&Param1&</color>.",
          "params": [
            "575"
          ]
        },
        {
          "name": "ATK Enhancement",
          "description": "Increases ATK by <color=#0abec5>&Param1&</color>",
          "params": [
            "1.5%"
          ]
        },
        {
          "name": "Crit DMG Boost",
          "description": "Increases Crit DMG by <color=#0abec5>&Param1&</color>",
          "params": [
            "3%"
          ]
        }
      ]
    },
    {
      "name": "Meticulous Budgeting",
      "talents": [
        {
          "name": "Meticulous Budgeting",
          "description": "When any Trekker inflicts ##Ignis Mark#1016# on a target, increases Ignis Trekkers' ATK in the squad by <color=#0abec5>&Param1&</color> for &Param2&s.",
          "params": [
            "16.6%",
            "15"
          ]
        },
        {
          "name": "ATK Enhancement",
          "description": "Increases Base ATK by <color=#0abec5>&Param1&</color>.",
          "params": [
            "50"
          ]
        },
        {
          "name": "DEF Enhancement",
          "description": "Increases Base DEF by <color=#0abec5>&Param1&</color>.",
          "params": [
            "10"
          ]
        },
        {
          "name": "HP Enhancement",
          "description": "Increases Base HP by <color=#0abec5>&Param1&</color>.",
          "params": [
            "575"
          ]
        },
        {
          "name": "ATK Enhancement",
          "description": "Increases ATK by <color=#0abec5>&Param1&</color>",
          "params": [
            "1.5%"
          ]
        },
        {
          "name": "Crit DMG Boost",
          "description": "Increases Crit DMG by <color=#0abec5>&Param1&</color>",
          "params": [
            "3%"
          ]
        },
        {
          "name": "ATK Enhancement",
          "description": "Increases Base ATK by <color=#0abec5>&Param1&</color>.",
          "params": [
            "50"
          ]
        },
        {
          "name": "DEF Enhancement",
          "description": "Increases Base DEF by <color=#0abec5>&Param1&</color>.",
          "params": [
            "10"
          ]
        },
        {
          "name": "HP Enhancement",
          "description": "Increases Base HP by <color=#0abec5>&Param1&</color>.",
          "params": [
            "575"
          ]
        },
        {
          "name": "ATK Enhancement",
          "description": "Increases ATK by <color=#0abec5>&Param1&</color>",
          "params": [
            "1.5%"
          ]
        },
        {
          "name": "Crit DMG Boost",
          "description": "Increases Crit DMG by <color=#0abec5>&Param1&</color>",
          "params": [
            "3%"
          ]
        }
      ]
    },
    {
      "name": "Stay Prepared",
      "talents": [
        {
          "name": "Stay Prepared",
          "description": "Increases Ignis DMG Kaede deals to elite or higher-tier targets by <color=#0abec5>&Param1&</color>.",
          "params": [
            "30%"
          ]
        },
        {
          "name": "ATK Enhancement",
          "description": "Increases Base ATK by <color=#0abec5>&Param1&</color>.",
          "params": [
            "50"
          ]
        },
        {
          "name": "DEF Enhancement",
          "description": "Increases Base DEF by <color=#0abec5>&Param1&</color>.",
          "params": [
            "10"
          ]
        },
        {
          "name": "HP Enhancement",
          "description": "Increases Base HP by <color=#0abec5>&Param1&</color>.",
          "params": [
            "575"
          ]
        },
        {
          "name": "ATK Enhancement",
          "description": "Increases ATK by <color=#0abec5>&Param1&</color>",
          "params": [
            "1.5%"
          ]
        },
        {
          "name": "Crit DMG Boost",
          "description": "Increases Crit DMG by <color=#0abec5>&Param1&</color>",
          "params": [
            "3%"
          ]
        },
        {
          "name": "ATK Enhancement",
          "description": "Increases Base ATK by <color=#0abec5>&Param1&</color>.",
          "params": [
            "50"
          ]
        },
        {
          "name": "DEF Enhancement",
          "description": "Increases Base DEF by <color=#0abec5>&Param1&</color>.",
          "params": [
            "10"
          ]
        },
        {
          "name": "HP Enhancement",
          "description": "Increases Base HP by <color=#0abec5>&Param1&</color>.",
          "params": [
            "575"
          ]
        },
        {
          "name": "ATK Enhancement",
          "description": "Increases ATK by <color=#0abec5>&Param1&</color>",
          "params": [
            "1.5%"
          ]
        },
        {
          "name": "Crit DMG Boost",
          "description": "Increases Crit DMG by <color=#0abec5>&Param1&</color>",
          "params": [
            "3%"
          ]
        }
      ]
    },
    {
      "name": "Thrifty Homemaking",
      "talents": [
        {
          "name": "Thrifty Homemaking",
          "description": "When an Ignis Trekker in the squad lands a crit hit, increases the target's Ignis DMG taken by <color=#0abec5>&Param1&</color> for &Param2&s, up to &Param3& stacks.",
          "params": [
            "3.2%",
            "10",
            "6"
          ]
        },
        {
          "name": "ATK Enhancement",
          "description": "Increases Base ATK by <color=#0abec5>&Param1&</color>.",
          "params": [
            "50"
          ]
        },
        {
          "name": "DEF Enhancement",
          "description": "Increases Base DEF by <color=#0abec5>&Param1&</color>.",
          "params": [
            "10"
          ]
        },
        {
          "name": "HP Enhancement",
          "description": "Increases Base HP by <color=#0abec5>&Param1&</color>.",
          "params": [
            "575"
          ]
        },
        {
          "name": "ATK Enhancement",
          "description": "Increases ATK by <color=#0abec5>&Param1&</color>",
          "params": [
            "1.5%"
          ]
        },
        {
          "name": "Crit DMG Boost",
          "description": "Increases Crit DMG by <color=#0abec5>&Param1&</color>",
          "params": [
            "3%"
          ]
        },
        {
          "name": "ATK Enhancement",
          "description": "Increases Base ATK by <color=#0abec5>&Param1&</color>.",
          "params": [
            "50"
          ]
        },
        {
          "name": "DEF Enhancement",
          "description": "Increases Base DEF by <color=#0abec5>&Param1&</color>.",
          "params": [
            "10"
          ]
        },
        {
          "name": "HP Enhancement",
          "description": "Increases Base HP by <color=#0abec5>&Param1&</color>.",
          "params": [
            "575"
          ]
        },
        {
          "name": "ATK Enhancement",
          "description": "Increases ATK by <color=#0abec5>&Param1&</color>",
          "params": [
            "1.5%"
          ]
        },
        {
          "name": "Crit DMG Boost",
          "description": "Increases Crit DMG by <color=#0abec5>&Param1&</color>",
          "params": [
            "3%"
          ]
        }
      ]
    }
  ],
  "stats": [
    {
      "hp": 1335,
      "atk": 114
    },
    {
      "hp": 1740,
      "atk": 148
    },
    {
      "hp": 2142,
      "atk": 182
    },
    {
      "hp": 2543,
      "atk": 216
    },
    {
      "hp": 2945,
      "atk": 250
    },
    {
      "hp": 3346,
      "atk": 284
    },
    {
      "hp": 3748,
      "atk": 318
    },
    {
      "hp": 4149,
      "atk": 352
    },
    {
      "hp": 4551,
      "atk": 386
    },
    {
      "hp": 4952,
      "atk": 420
    },
    {
      "hp": 5943,
      "atk": 504
    },
    {
      "hp": 6345,
      "atk": 538
    },
    {
      "hp": 6746,
      "atk": 572
    },
    {
      "hp": 7148,
      "atk": 606
    },
    {
      "hp": 7549,
      "atk": 640
    },
    {
      "hp": 7951,
      "atk": 674
    },
    {
      "hp": 8352,
      "atk": 708
    },
    {
      "hp": 8754,
      "atk": 742
    },
    {
      "hp": 9155,
      "atk": 776
    },
    {
      "hp": 9557,
      "atk": 811
    },
    {
      "hp": 9959,
      "atk": 845
    },
    {
      "hp": 11953,
      "atk": 1014
    },
    {
      "hp": 12354,
      "atk": 1048
    },
    {
      "hp": 12756,
      "atk": 1082
    },
    {
      "hp": 13157,
      "atk": 1116
    },
    {
      "hp": 13559,
      "atk": 1150
    },
    {
      "hp": 13960,
      "atk": 1184
    },
    {
      "hp": 14362,
      "atk": 1218
    },
    {
      "hp": 14763,
      "atk": 1252
    },
    {
      "hp": 15165,
      "atk": 1286
    },
    {
      "hp": 15566,
      "atk": 1320
    },
    {
      "hp": 15968,
      "atk": 1354
    },
    {
      "hp": 19167,
      "atk": 1626
    },
    {
      "hp": 19568,
      "atk": 1660
    },
    {
      "hp": 19970,
      "atk": 1694
    },
    {
      "hp": 20371,
      "atk": 1728
    },
    {
      "hp": 20773,
      "atk": 1762
    },
    {
      "hp": 21174,
      "atk": 1796
    },
    {
      "hp": 21576,
      "atk": 1830
    },
    {
      "hp": 21977,
      "atk": 1864
    },
    {
      "hp": 22379,
      "atk": 1898
    },
    {
      "hp": 22780,
      "atk": 1932
    },
    {
      "hp": 23182,
      "atk": 1966
    },
    {
      "hp": 27814,
      "atk": 2359
    },
    {
      "hp": 28216,
      "atk": 2393
    },
    {
      "hp": 28617,
      "atk": 2427
    },
    {
      "hp": 29019,
      "atk": 2461
    },
    {
      "hp": 29420,
      "atk": 2495
    },
    {
      "hp": 29822,
      "atk": 2529
    },
    {
      "hp": 30223,
      "atk": 2563
    },
    {
      "hp": 30625,
      "atk": 2597
    },
    {
      "hp": 31026,
      "atk": 2631
    },
    {
      "hp": 31428,
      "atk": 2665
    },
    {
      "hp": 31830,
      "atk": 2700
    },
    {
      "hp": 38200,
      "atk": 3240
    },
    {
      "hp": 38602,
      "atk": 3274
    },
    {
      "hp": 39004,
      "atk": 3308
    },
    {
      "hp": 39405,
      "atk": 3342
    },
    {
      "hp": 39807,
      "atk": 3376
    },
    {
      "hp": 40208,
      "atk": 3410
    },
    {
      "hp": 40610,
      "atk": 3444
    },
    {
      "hp": 41011,
      "atk": 3478
    },
    {
      "hp": 41413,
      "atk": 3512
    },
    {
      "hp": 41814,
      "atk": 3546
    },
    {
      "hp": 42216,
      "atk": 3580
    },
    {
      "hp": 50662,
      "atk": 4297
    },
    {
      "hp": 51064,
      "atk": 4331
    },
    {
      "hp": 51465,
      "atk": 4365
    },
    {
      "hp": 51867,
      "atk": 4399
    },
    {
      "hp": 52268,
      "atk": 4433
    },
    {
      "hp": 52670,
      "atk": 4467
    },
    {
      "hp": 53071,
      "atk": 4501
    },
    {
      "hp": 53473,
      "atk": 4535
    },
    {
      "hp": 53874,
      "atk": 4569
    },
    {
      "hp": 54276,
      "atk": 4603
    },
    {
      "hp": 54677,
      "atk": 4637
    },
    {
      "hp": 65612,
      "atk": 5565
    },
    {
      "hp": 66013,
      "atk": 5599
    },
    {
      "hp": 66415,
      "atk": 5633
    },
    {
      "hp": 66816,
      "atk": 5667
    },
    {
      "hp": 67218,
      "atk": 5701
    },
    {
      "hp": 67620,
      "atk": 5735
    },
    {
      "hp": 68021,
      "atk": 5769
    },
    {
      "hp": 68423,
      "atk": 5803
    },
    {
      "hp": 68824,
      "atk": 5837
    },
    {
      "hp": 69226,
      "atk": 5871
    },
    {
      "hp": 69627,
      "atk": 5905
    },
    {
      "hp": 83547,
      "atk": 7086
    },
    {
      "hp": 83949,
      "atk": 7120
    },
    {
      "hp": 84351,
      "atk": 7154
    },
    {
      "hp": 84752,
      "atk": 7188
    },
    {
      "hp": 85154,
      "atk": 7222
    },
    {
      "hp": 85555,
      "atk": 7256
    },
    {
      "hp": 85957,
      "atk": 7290
    },
    {
      "hp": 86358,
      "atk": 7324
    },
    {
      "hp": 86760,
      "atk": 7358
    },
    {
      "hp": 87161,
      "atk": 7392
    },
    {
      "hp": 87563,
      "atk": 7426
    },
    {
      "hp": 87563,
      "atk": 7426
    }
  ],
  "upgrades": [],
  "skillUpgrades": []
};
