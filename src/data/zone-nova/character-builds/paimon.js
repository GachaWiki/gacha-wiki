// Paimon Build - Zone Nova Character Build
// SSR Ice Healer - Dream Sand Sustain and Rescue Healer
// Editorial content hand-curated 2026-12-04; skill text matches the live character data (Lv.14).

export const paimonBuild = {
    name: "Paimon",
    role: "Healer",
    buildType: "Dream Sand Sustain and Rescue Healer",
    description: "Paimon is an Ice Healer who protects the whole team with [Dream Sand] and a one-time rescue per ally. At battle start every ally gains Max HP, a 30% Max HP shield, 2 stacks of [Dream Sand] (each stack: +20% DEF, +10% damage reduction, +36.7% healing received) and 1 [Dream Double] rescue charge that keeps them at 1 HP instead of dying. While she is alive, allies regain a stack every 3 seconds and spend 2 stacks whenever they cast an Ultimate or drop to 50% HP, triggering a team heal plus a shield. Her Ultimate (3 Energy) adds a Max HP shield, 5 heals over 5 seconds, enhanced [Dream Quilt] and [Snoring] on all enemies.",
    skillPriority: [
      {
        skill: "Passive: Dream Shift",
        priority: 1,
        level: "Level 14",
        reason: "Opening [Dream Sand], the 3-second refill, and both spend triggers (Ultimate support and emergency recovery). The heals scale from 200% and 300% ATK to 431.1% and 733.3% ATK with level",
        description: "At the start of battle, all allies gain 36.7% Max HP. Each ally gains a shield equal to 30% of their own Max HP, 2 stacks of [Dream Sand], and 1 [Dream Double] rescue charge.\nWhile Paimon is alive, each ally without [Awake] gains 1 stack of [Dream Sand] at most once every 3 seconds.\nWhen another ally casts an Ultimate while holding at least 2 stacks of [Dream Sand], they spend 2 stacks to heal the living ally with the lowest current HP percentage for 431.1% of Paimon's ATK + 1911. The caster gains a shield equal to 15% of Paimon's Max HP and [Awake]. Paimon's own Ultimate does not trigger this support.\nAfter an ally takes an attack, if their HP is 50% or lower and they hold at least 2 stacks of [Dream Sand], they spend 2 stacks to trigger emergency recovery. Emergency recovery removes 1 stack of each debuff, damage-over-time status, and control effect from that ally, heals them for 733.3% of Paimon's ATK + 4400, and grants them a shield equal to 10% of Paimon's Max HP and [Awake]. Both emergency recovery and Ultimate support require Paimon to be alive. Emergency recovery can trigger at most once every 0.05 seconds per ally.\n[Dream Sand]: Each stack grants 20% DEF, 10% damage reduction, and 36.7% healing received. Up to 2 stacks, with no time limit.\n[Awake]: Increases damage dealt by 20% for 6 seconds. Dream Sand cannot be gained during this state, but existing stacks can still be consumed to trigger Ultimate support or emergency recovery when their conditions are met. Ultimate support and emergency recovery spend the same Dream Sand.\n[Dream Double]: On taking lethal damage or when an attack leaves the holder at 1 HP, consumes 1 rescue charge to keep the holder at 1 HP, restore HP equal to 150% of their own Max HP, and grant [Tenacity] for 5 seconds. Each ally can be rescued up to once per battle, even after Paimon falls. This rescue can trigger together with Dream Sand emergency recovery on the same hit.\n[Tenacity]: HP cannot fall below 1."
      },
      {
        skill: "Ultimate: All Aboard the Nap Express",
        priority: 2,
        level: "Level 14",
        reason: "Team shield plus 5 heals over 5 seconds, enhanced [Dream Quilt] (damage taken -30%) and [Snoring] on all enemies. Only 3 Energy",
        description: "Energy Cost: 3\nCooldown: 5.0s\nAll allies gain a shield equal to 34.4% of Paimon's Max HP and recover 5.9% of her Max HP once per second for 5 seconds, for a total of 5 heals.\nAlso grants enhanced [Dream Quilt] for 8 seconds: increases DEF by 35% and reduces damage taken by 30%, replacing the normal form.\nApplies [Snoring] to all enemies for 6 seconds, increasing all skill cooldowns by 15%. This effect does not stack."
      },
      {
        skill: "Auto Skill: Tuck Everyone In",
        priority: 3,
        level: "Level 14",
        reason: "Team heal plus [Dream Quilt] (DEF +35%, damage taken -15%) for 8 seconds on a 10-second cooldown",
        description: "Cooldown: 10.0s\nImmediately restores HP equal to 382.2% of Paimon's ATK + 1667 to all allies and grants [Dream Quilt] for 8 seconds.\n[Dream Quilt]: Increases DEF by 35% and reduces damage taken by 15%. Its normal and enhanced forms cannot stack. The normal form cannot replace or extend an active enhanced form."
      },
      {
        skill: "Normal Attack: Yawning Bubbles",
        priority: 4,
        level: "Level 14",
        reason: "120% ATK single-target filler; cap it last",
        description: "Cooldown: 2.0s\nDeals ice damage equal to 120% ATK to the targeted enemy."
      }
    ],
    recommendedMemoryCards: [
      {
        name: "Midnight Pact",
        effect: "Exclusive card: ATK +33.5% for the wearer and +40% Max HP and DEF for all allies at max awaken. Casting a Skill grants all allies 3 stacks of [Restful Sleep] and an Ultimate grants 2 stacks.",
        priority: "Must Have",
        note: "[Restful Sleep] reduces damage taken by 4% per stack, up to 15 stacks, with no time limit.",
        characterSpecific: true,
        memoryImage: "midnight-pact.png",
        memoryStats: {
          hp: "6,000",
          attack: "600",
          defense: "600"
        }
      },
      {
        name: "The Beauty of Heikyo Castle",
        effect: "SSS-tier Healer memory in the memory tier list.",
        characterSpecific: false,
        memoryImage: "Snowcard.jpg",
        memoryStats: {
          hp: "5,000",
          attack: "500",
          defense: "500"
        },
        description: "Healing increases by 30%, when the healed target's HP is full, their damage increases by 24% for 10 seconds",
        priority: "Great"
      },
      {
        name: "A Smile to Topple Cities",
        effect: "SS-tier Healer memory in the memory tier list.",
        characterSpecific: false,
        memoryImage: "Gaiacard.jpg",
        memoryStats: {
          hp: "6,300",
          attack: "580",
          defense: "585"
        },
        description: "HP increased by 40%, Healing Amount increased by 40%. When the wearer heals within 1 second, Healing Amount additionally increased by 40%",
        priority: "Good"
      }
    ],
    alternativeMemoryCards: [
      {
        name: "Gentle Morning Command",
        effect: "SS-tier Healer memory in the memory tier list.",
        characterSpecific: false,
        memoryImage: "Jillcard.jpg",
        memoryStats: {
          hp: "6,000",
          attack: "600",
          defense: "600"
        },
        description: "ATK increases by 33.5%\nAfter an ally is healed, the wearer gains [Military Order] (up to 50 stacks) for 6s.\nFor every 10 stacks of [Military Order], all allies' healing received additionally increases by 16.5%, and damage taken is reduced by 3.3%.\nWhen the wearer casts their Ultimate, consume all [Military Order]. Every 10 stacks increase all allies' ATK by 5% for 6s."
      }
    ],
    runes: {
      primary: "Attack %",
      secondary: "HP %",
      stats: [
        "Attack %"
      ],
      additionalStats: [
        "Attack",
        "HP"
      ],
      buildNote: "Her heals scale on ATK, and her combo skill counts her ATK at battle start: every 500 ATK adds +10% healing dealt and -5% damage taken for all allies, up to 7 times. Her shields scale on her Max HP.",
      recommendedSets: [
        {
          name: "Harmonia 4-piece + Alpha 2-piece",
          englishName: "Harmonia 4-piece + Alpha 2-piece",
          mainRune: "Harmonia",
          secondaryRune: "Alpha",
          description: "ATK +16%, plus +50% ATK at battle start that drops 5% every 5 seconds: stronger opening heals and more combo skill stacks."
        }
      ],
      alternativeSets: [
        {
          name: "Poki 4-piece + Zane 2-piece",
          englishName: "Poki 4-piece + Zane 2-piece",
          mainRune: "Poki",
          secondaryRune: "Zane",
          description: "Shield effect +20% and HP +8% for bigger Ultimate and [Dream Sand] shields."
        }
      ]
    },
    mainStatsByPosition: {
      "1": {
        name: "Position 1: Fixed Main Stat",
        stat: "HP (Flat Value)",
        description: "Always HP - no other options",
        isFixed: true
      },
      "2": {
        name: "Position 2: Fixed Main Stat",
        stat: "Attack (Flat Value)",
        description: "Always Attack - no other options",
        isFixed: true
      },
      "3": {
        name: "Position 3: Fixed Main Stat",
        stat: "Defense (Flat Value)",
        description: "Always Defense - no other options",
        isFixed: true
      },
      "4": {
        name: "Position 4: Variable Main Stats",
        recommendedStat: "Attack (%)",
        availableStats: [
          "Healing Effectiveness (%)",
          "Critical Rate (%)",
          "Critical Damage (%)",
          "Attack Penetration (%)",
          "Attack (%)",
          "HP (%)",
          "Defense (%)"
        ],
        description: "ATK% feeds every heal and the combo skill count (every 500 ATK = +10% healing dealt and -5% damage taken for all allies)."
      },
      "5": {
        name: "Position 5: Variable Main Stats",
        recommendedStat: "Attack (%) / HP (%)",
        availableStats: [
          "Wind Attribute Damage (%)",
          "Fire Attribute Damage (%)",
          "Ice Attribute Damage (%)",
          "Holy Attribute Damage (%)",
          "Chaos Attribute Damage (%)",
          "Attack (%)",
          "HP (%)",
          "Defense (%)"
        ],
        description: "ATK% for heals; HP% if you want bigger shields."
      },
      "6": {
        name: "Position 6: Variable Main Stats",
        recommendedStat: "Attack (%) / HP (%)",
        availableStats: [
          "Attack (%)",
          "HP (%)",
          "Defense (%)"
        ],
        description: "Same choice as Position 5: ATK% for heals, HP% for shields."
      }
    },
    awakenings: {
      priority: "A1 first: the first Ultimate costs no Energy and all allies open with 2 seconds of [Absolute Defense] (all damage taken reduced to 0). A2 raises [Dream Sand] to 4 starting stacks and grants +20% Max HP to all allies. A6 grants +15% all Resistances and a second [Dream Double] rescue per ally. A3/A5 raise skill levels by 2 and are dupe-gated.",
      keyMilestones: [
        {
          level: 1,
          effect: "The first Ultimate costs no Energy. At the start of battle, all allies gain [Absolute Defense] for 2 seconds.\n[Absolute Defense]: All damage taken is reduced to 0 while this effect lasts.",
          importance: 1,
          importanceLabel: "Very Good"
        },
        {
          level: 2,
          effect: "All allies gain 20% Max HP. The maximum and starting stacks of [Dream Sand] increase from 2 to 4. Each Ultimate support or emergency recovery still consumes only 2 stacks.\nRemaining Dream Sand continues to grant its bonuses during [Awake] and can still be consumed to trigger Ultimate support or emergency recovery when their conditions are met. Dream Sand cannot be gained during [Awake].",
          importance: 1,
          importanceLabel: "Very Good"
        },
        {
          level: 3,
          effect: "Normal Attack, Skill, Ultimate, and Passive levels increase by 2.",
          importance: 3,
          importanceLabel: "Mid"
        },
        {
          level: 4,
          effect: "Increases Paimon's ATK by 35%. Allies with [Awake] gain 10% to all Resistances while it lasts.\nExtends the duration of [Absolute Defense] granted to all allies at the start of battle from 2 to 3 seconds.",
          importance: 2,
          importanceLabel: "Good"
        },
        {
          level: 5,
          effect: "Normal Attack, Skill, Ultimate, and Passive levels increase by 2.",
          importance: 3,
          importanceLabel: "Mid"
        },
        {
          level: 6,
          effect: "All allies gain 15% to all Resistances. Each ally can be rescued by [Dream Double] up to twice per battle, and its [Tenacity] lasts 8 seconds.",
          importance: 1,
          importanceLabel: "Very Good"
        }
      ]
    },
    teamSkill: {
      name: "Combo Skill",
      description: "At the start of battle, all allies gain 25% ATK, 25% Max HP, and 25% healing received. Paimon's healing dealt increases by 30%, plus 10% more per 500 ATK (up to 7 times); all allies' damage taken decreases by 5% per 500 ATK (up to 7 times). Requires 2 Bikta or 2 Ice characters."
    },
    teamSynergy: {
      goodWith: [
        "Nahema",
        "Wrath-Samael",
        "Pride-Lucifer",
        "Bedivere",
        "Fenrir",
        "Naiya"
      ],
      note: "Her combo skill needs 2 Bikta or 2 Ice characters: Nahema, Wrath-Samael or Pride-Lucifer cover it from Bikta; Bedivere, Fenrir or Naiya cover it from Ice. Allies that cast Ultimates often get the most from [Dream Sand]: every Ultimate cast while holding 2 stacks triggers a team heal and a shield."
    }
  };
