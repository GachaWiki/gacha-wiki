// Leafia Character Data - Stella Sora
// Generated from live game tables (Dec 3 2026 patch, v2.2.0)

export const Leafia = {
  "id": 161,
  "name": "Leafia",
  "icon": "/stella/assets/Leafia.png",
  "portrait": "/stella/assets/Leafia_portrait.png",
  "background": "/stella/assets/Leafia_background.png",
  "description": "Mapping data into lines and recording every detail on paper—that's Leafia's calling as a surveyor.",
  "voiceActor": {
    "cn": "Miao Zi",
    "cnLocalized": "苗子",
    "jp": "Chiyuki Miura",
    "jpLocalized": "三浦千幸"
  },
  "birthday": "3.5",
  "grade": 5,
  "element": "Terra",
  "position": "Versatile",
  "attackType": "Ranged",
  "style": "Steady",
  "faction": "Trekker Association",
  "tags": [
    "Versatile",
    "Steady",
    "Trekker Association"
  ],
  "dateEvents": [
    {
      "name": "Expert Goofball",
      "icon": "DatingSPCG_161301",
      "clue": "Visit the Cave to unlock",
      "secondChoice": "Keep exploring deeper."
    },
    {
      "name": "Opening Up",
      "icon": "DatingSPCG_161302",
      "clue": "Visit Hot Spring Resort to unlock",
      "secondChoice": "Let's go soak in the hot springs."
    }
  ],
  "giftPreferences": {
    "loves": [
      "Blazing Wings",
      "Card Capturer",
      "Cosmic Form",
      "Fiery Honeypot",
      "Love Candle",
      "Moonlit Companion",
      "Reflective Photo Capturer",
      "Star Eclipse",
      "Ultra-Precision Photo Capturer"
    ],
    "hates": [
      "Blazing Wind Spinner",
      "Chilling Wind Spinner",
      "Whisper Wind Spinner"
    ]
  },
  "normalAttack": {
    "name": "Crystal Generation",
    "icon": "Icon/Skill/16101_Normal",
    "description": "Continuously generates Plotting Crystals.\nStrike 1: <color=#fb8037>&Param1&</color> of ATK as Terra Auto Attack DMG.\nStrike 2: <color=#fb8037>&Param2&</color> of ATK as Terra Auto Attack DMG.\nStrike 3: <color=#fb8037>&Param3&</color> of ATK as Terra Auto Attack DMG.\nWhen an Auto Attack deals DMG, there is a 10% chance to generate 1 Resource Marker, up to 1 per second.",
    "shortDescription": "Continuously generates Plotting Crystals to deal DMG, with a chance to generate 1 Resource Marker.",
    "params": [
      "66%/76%/86%/116%/125%/134%/153%/161%/169%/185%/198%/211%/224%",
      "66%/76%/86%/116%/125%/134%/153%/161%/169%/185%/198%/211%/224%",
      "66%/76%/86%/116%/125%/134%/153%/161%/169%/185%/198%/211%/224%"
    ],
    "hints": {}
  },
  "skill": {
    "name": "Crystal Vein Survey",
    "icon": "Icon/Skill/16101_Skill_Main",
    "description": "Unleashes Stratum Echo, dealing <color=#fb8037>&Param1&</color> of ATK as AoE Terra Skill DMG and generating 5 ##Resource Markers#4056#. When there are more than 10 ##Resource Markers#4056#, consumes 10 to generate 1 Observation Point for 10s (max 1 active). The Observation Point fires bullets at the Main Trekker's target every 3s, dealing <color=#fb8037>&Param2&</color> of ATK as Terra Auto Attack DMG. All these attacks can trigger ##Terra Mark#1020#, dealing &Param3& of ATK as AoE Terra Mark DMG.",
    "shortDescription": "Unleashes Stratum Echo to deal DMG and generate ##Resource Markers#4056#. Can consume ##Resource Markers#4056# to generate Observation Points.",
    "params": [
      "65%/74%/84%/113%/122%/131%/149%/157%/165%/180%/193%/206%/219%",
      "19.4%/22.3%/25.2%/33.9%/36.6%/39.3%/44.7%/47%/49.4%/54%/57.9%/61.7%/65.6%",
      "18%/23.4%/28.8%/34.1%/39.5%/44.9%/50.3%/55.7%/61%"
    ],
    "hints": {
      "4056": {
        "id": 4056,
        "name": "Resource Markers",
        "description": "While surveying, Leafia can discover Resource Markers. Up to 20 can be held. Used to generate Observation Points."
      },
      "1020": {
        "id": 1020,
        "name": "Terra Mark",
        "description": "The generic name for all Terra Marks.\u000bWhen triggered by specific Terra Trekkers' attacks, the status is removed, and a special effect is activated."
      }
    },
    "cooldown": "18s"
  },
  "supportSkill": {
    "name": "Area Plotting",
    "icon": "Icon/Skill/16101_Skill_Support",
    "description": "Generates 1 Observation Point for 10s (max 1 active). Upon generation, the Observation Point performs a Vanguard Strike, dealing <color=#fb8037>&Param1&</color> of ATK as AoE Terra Auto Attack DMG and generating Tactical Mapping. Tactical Mapping deals <color=#fb8037>&Param2&</color> of ATK as AoE Terra Auto Attack DMG every 2s, lasting until the Observation Point expires. All these attacks inflict ##Terra Mark: Earth Vein#2029#.",
    "shortDescription": "Generates 1 Observation Point to deal DMG.",
    "params": [
      "117%/135%/152%/205%/222%/238%/271%/285%/299%/327%/351%/374%/397%",
      "142%/164%/185%/249%/269%/289%/329%/346%/363%/397%/425%/454%/482%"
    ],
    "hints": {
      "2029": {
        "id": 2029,
        "name": "Terra Mark: Earth Vein",
        "description": "A special status applied to the target by some Terra Trekkers, lasting for 10s.\u000bCan be triggered by the attacks of specific Terra Trekkers. When triggered, removes the status and activates special effects."
      }
    },
    "cooldown": "14s"
  },
  "ultimate": {
    "name": "Terrain Mapping",
    "icon": "Icon/Skill/16101_Ultra",
    "description": "Unleashes Terrain Mapping for 20s, dealing <color=#fb8037>&Param1&</color> of ATK as AoE Terra Ultimate DMG every 3s.",
    "shortDescription": "Unleashes Terrain Mapping to deal DMG over time.",
    "params": [
      "97%/111%/126%/169%/183%/196%/224%/235%/247%/270%/289%/309%/328%"
    ],
    "hints": {},
    "cooldown": "30s",
    "energy": 264
  },
  "talents": [
    {
      "name": "Genius Surveyor",
      "talents": [
        {
          "name": "Genius Surveyor",
          "description": "When any Trekker inflicts a ##Terra Mark#1020# on a target, the target takes <color=#0abec5>&Param1&</color> more Terra DMG for &Param2&s, up to &Param3& stacks.",
          "params": [
            "5.2%",
            "8",
            "5"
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
          "name": "Auto Attack DMG Boost",
          "description": "Increases Auto Attack DMG by <color=#0abec5>&Param1&</color>",
          "params": [
            "2.1%"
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
          "name": "Auto Attack DMG Boost",
          "description": "Increases Auto Attack DMG by <color=#0abec5>&Param1&</color>",
          "params": [
            "2.1%"
          ]
        }
      ]
    },
    {
      "name": "Starsea Voyage",
      "talents": [
        {
          "name": "Starsea Voyage",
          "description": "When Leafia deals Auto Attack DMG, increases her ATK by <color=#0abec5>&Param1&</color> for &Param2&s.",
          "params": [
            "45%",
            "8"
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
          "name": "Auto Attack DMG Boost",
          "description": "Increases Auto Attack DMG by <color=#0abec5>&Param1&</color>",
          "params": [
            "2.1%"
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
          "name": "Auto Attack DMG Boost",
          "description": "Increases Auto Attack DMG by <color=#0abec5>&Param1&</color>",
          "params": [
            "2.1%"
          ]
        }
      ]
    },
    {
      "name": "Leader's Duty",
      "talents": [
        {
          "name": "Leader's Duty",
          "description": "When Leafia casts a skill, increases Terra Trekkers' Auto Attack DMG by <color=#0abec5>&Param1&</color> for &Param2&s.",
          "params": [
            "30%",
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
          "name": "Auto Attack DMG Boost",
          "description": "Increases Auto Attack DMG by <color=#0abec5>&Param1&</color>",
          "params": [
            "2.1%"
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
          "name": "Auto Attack DMG Boost",
          "description": "Increases Auto Attack DMG by <color=#0abec5>&Param1&</color>",
          "params": [
            "2.1%"
          ]
        }
      ]
    },
    {
      "name": "Relentless Mapping",
      "talents": [
        {
          "name": "Relentless Mapping",
          "description": "When ##Terra Mark#1020# is triggered, increases Leafia's Terra DMG by <color=#0abec5>&Param1&</color> for &Param2&s.",
          "params": [
            "30%",
            "8"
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
          "name": "Auto Attack DMG Boost",
          "description": "Increases Auto Attack DMG by <color=#0abec5>&Param1&</color>",
          "params": [
            "2.1%"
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
          "name": "Auto Attack DMG Boost",
          "description": "Increases Auto Attack DMG by <color=#0abec5>&Param1&</color>",
          "params": [
            "2.1%"
          ]
        }
      ]
    },
    {
      "name": "Wildland Sigil",
      "talents": [
        {
          "name": "Wildland Sigil",
          "description": "Increases Leafia's Auto Attack DMG to elite or higher-tier targets by <color=#0abec5>&Param1&</color>.",
          "params": [
            "40%"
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
          "name": "Auto Attack DMG Boost",
          "description": "Increases Auto Attack DMG by <color=#0abec5>&Param1&</color>",
          "params": [
            "2.1%"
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
          "name": "Auto Attack DMG Boost",
          "description": "Increases Auto Attack DMG by <color=#0abec5>&Param1&</color>",
          "params": [
            "2.1%"
          ]
        }
      ]
    }
  ],
  "stats": [
    {
      "hp": 782,
      "atk": 114
    },
    {
      "hp": 1017,
      "atk": 149
    },
    {
      "hp": 1252,
      "atk": 183
    },
    {
      "hp": 1486,
      "atk": 217
    },
    {
      "hp": 1721,
      "atk": 252
    },
    {
      "hp": 1956,
      "atk": 286
    },
    {
      "hp": 2190,
      "atk": 320
    },
    {
      "hp": 2425,
      "atk": 355
    },
    {
      "hp": 2660,
      "atk": 389
    },
    {
      "hp": 2895,
      "atk": 423
    },
    {
      "hp": 3474,
      "atk": 508
    },
    {
      "hp": 3708,
      "atk": 542
    },
    {
      "hp": 3943,
      "atk": 577
    },
    {
      "hp": 4178,
      "atk": 611
    },
    {
      "hp": 4412,
      "atk": 645
    },
    {
      "hp": 4647,
      "atk": 680
    },
    {
      "hp": 4882,
      "atk": 714
    },
    {
      "hp": 5116,
      "atk": 748
    },
    {
      "hp": 5351,
      "atk": 782
    },
    {
      "hp": 5586,
      "atk": 817
    },
    {
      "hp": 5820,
      "atk": 851
    },
    {
      "hp": 6986,
      "atk": 1022
    },
    {
      "hp": 7221,
      "atk": 1056
    },
    {
      "hp": 7456,
      "atk": 1090
    },
    {
      "hp": 7690,
      "atk": 1125
    },
    {
      "hp": 7925,
      "atk": 1159
    },
    {
      "hp": 8160,
      "atk": 1193
    },
    {
      "hp": 8394,
      "atk": 1228
    },
    {
      "hp": 8629,
      "atk": 1262
    },
    {
      "hp": 8864,
      "atk": 1296
    },
    {
      "hp": 9098,
      "atk": 1330
    },
    {
      "hp": 9333,
      "atk": 1365
    },
    {
      "hp": 11203,
      "atk": 1638
    },
    {
      "hp": 11438,
      "atk": 1673
    },
    {
      "hp": 11672,
      "atk": 1707
    },
    {
      "hp": 11907,
      "atk": 1741
    },
    {
      "hp": 12142,
      "atk": 1775
    },
    {
      "hp": 12376,
      "atk": 1810
    },
    {
      "hp": 12611,
      "atk": 1844
    },
    {
      "hp": 12846,
      "atk": 1878
    },
    {
      "hp": 13080,
      "atk": 1913
    },
    {
      "hp": 13315,
      "atk": 1947
    },
    {
      "hp": 13550,
      "atk": 1981
    },
    {
      "hp": 16257,
      "atk": 2377
    },
    {
      "hp": 16491,
      "atk": 2412
    },
    {
      "hp": 16726,
      "atk": 2446
    },
    {
      "hp": 16961,
      "atk": 2480
    },
    {
      "hp": 17195,
      "atk": 2515
    },
    {
      "hp": 17430,
      "atk": 2549
    },
    {
      "hp": 17665,
      "atk": 2583
    },
    {
      "hp": 17899,
      "atk": 2617
    },
    {
      "hp": 18134,
      "atk": 2652
    },
    {
      "hp": 18369,
      "atk": 2686
    },
    {
      "hp": 18604,
      "atk": 2720
    },
    {
      "hp": 22327,
      "atk": 3265
    },
    {
      "hp": 22562,
      "atk": 3299
    },
    {
      "hp": 22797,
      "atk": 3334
    },
    {
      "hp": 23032,
      "atk": 3368
    },
    {
      "hp": 23266,
      "atk": 3402
    },
    {
      "hp": 23501,
      "atk": 3437
    },
    {
      "hp": 23736,
      "atk": 3471
    },
    {
      "hp": 23970,
      "atk": 3505
    },
    {
      "hp": 24205,
      "atk": 3540
    },
    {
      "hp": 24440,
      "atk": 3574
    },
    {
      "hp": 24674,
      "atk": 3608
    },
    {
      "hp": 29611,
      "atk": 4330
    },
    {
      "hp": 29846,
      "atk": 4364
    },
    {
      "hp": 30080,
      "atk": 4399
    },
    {
      "hp": 30315,
      "atk": 4433
    },
    {
      "hp": 30550,
      "atk": 4467
    },
    {
      "hp": 30784,
      "atk": 4502
    },
    {
      "hp": 31019,
      "atk": 4536
    },
    {
      "hp": 31254,
      "atk": 4570
    },
    {
      "hp": 31488,
      "atk": 4605
    },
    {
      "hp": 31723,
      "atk": 4639
    },
    {
      "hp": 31958,
      "atk": 4673
    },
    {
      "hp": 38349,
      "atk": 5608
    },
    {
      "hp": 38584,
      "atk": 5642
    },
    {
      "hp": 38819,
      "atk": 5677
    },
    {
      "hp": 39053,
      "atk": 5711
    },
    {
      "hp": 39288,
      "atk": 5745
    },
    {
      "hp": 39523,
      "atk": 5779
    },
    {
      "hp": 39758,
      "atk": 5814
    },
    {
      "hp": 39992,
      "atk": 5848
    },
    {
      "hp": 40227,
      "atk": 5882
    },
    {
      "hp": 40462,
      "atk": 5917
    },
    {
      "hp": 40696,
      "atk": 5951
    },
    {
      "hp": 48832,
      "atk": 7141
    },
    {
      "hp": 49067,
      "atk": 7175
    },
    {
      "hp": 49302,
      "atk": 7209
    },
    {
      "hp": 49537,
      "atk": 7244
    },
    {
      "hp": 49771,
      "atk": 7278
    },
    {
      "hp": 50006,
      "atk": 7312
    },
    {
      "hp": 50241,
      "atk": 7347
    },
    {
      "hp": 50475,
      "atk": 7381
    },
    {
      "hp": 50710,
      "atk": 7415
    },
    {
      "hp": 50945,
      "atk": 7450
    },
    {
      "hp": 51179,
      "atk": 7484
    },
    {
      "hp": 51179,
      "atk": 7484
    }
  ],
  "upgrades": [],
  "skillUpgrades": []
};
