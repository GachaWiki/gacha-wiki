// Paimon - Zone Nova Character Data
// SSR Healer from Bikta faction with Ice element
// Generated from decrypted live master data (2026-12-04); skills at max level (Lv.10)
export const paimonData = {
  name: "Paimon",
  image: "Paimon.png",
  rarity: 'SSR',
  element: 'Ice',
  class: 'Healer',
  role: "Healer",
  faction: "Bikta",
  stats: {
    hp: "6,000",
    attack: "600",
    defense: "600",
    energyRecovery: '0.25/s',
    critRate: '0%',
    critDmg: '50%',
    maxCritRate: '0%',
    maxCritDmg: '50%',
  },
  maxStats: {
    hp: '9,564',
    attack: '1,052',
    defense: '600',
  },
  talentTree: {
    totals: ["ATK +75.4%", "HP +59.4%"],
    enhancementNodes: [
      {
        name: "Enhancement I",
        rank: 2,
        bonus: "ATK +10%, HP +10%",
        materials: [{"name": "Canopic Jar", "amount": 1, "icon": "Icon_Talent_Rankup_Rare_3.png"}, {"name": "Empress Mask", "amount": 1, "icon": "Icon_Talent_Rankup_Epic_2.png"}],
        gold: 5000,
      },
      {
        name: "Enhancement II",
        rank: 4,
        bonus: "ATK +15%, HP +15%",
        materials: [{"name": "Canopic Jar", "amount": 3, "icon": "Icon_Talent_Rankup_Rare_3.png"}, {"name": "Empress Mask", "amount": 1, "icon": "Icon_Talent_Rankup_Epic_2.png"}, {"name": "The Original Aether", "amount": 1, "icon": "Icon_Talent_Rankup_Special.png"}],
        gold: 20000,
      },
      {
        name: "Enhancement III",
        rank: 6,
        bonus: "ATK +20%, HP +20%",
        materials: [{"name": "Canopic Jar", "amount": 10, "icon": "Icon_Talent_Rankup_Rare_3.png"}, {"name": "Empress Mask", "amount": 1, "icon": "Icon_Talent_Rankup_Epic_2.png"}, {"name": "The Original Aether", "amount": 1, "icon": "Icon_Talent_Rankup_Special.png"}],
        gold: 160000,
      },
    ],
    statNodes: [
      {
        node: "N1",
        stat: "HP +3.2%",
        unlock: "After E1",
        materials: [{"name": "Canopic Jar", "amount": 1, "icon": "Icon_Talent_Rankup_Rare_3.png"}],
        gold: 5000,
      },
      {
        node: "N2",
        stat: "ATK +3.2%",
        unlock: "Start",
        materials: [],
        gold: 2500,
      },
      {
        node: "N3",
        stat: "ATK +3.2%",
        unlock: "After N1",
        materials: [{"name": "Canopic Jar", "amount": 1, "icon": "Icon_Talent_Rankup_Rare_3.png"}],
        gold: 10000,
      },
      {
        node: "N4",
        stat: "ATK +3.2%",
        unlock: "After N1",
        materials: [{"name": "Canopic Jar", "amount": 1, "icon": "Icon_Talent_Rankup_Rare_3.png"}],
        gold: 10000,
      },
      {
        node: "N5",
        stat: "ATK +4.8%",
        unlock: "After N2",
        materials: [{"name": "Canopic Jar", "amount": 3, "icon": "Icon_Talent_Rankup_Rare_3.png"}],
        gold: 20000,
      },
      {
        node: "N6",
        stat: "ATK +4.8%",
        unlock: "After N2",
        materials: [{"name": "Canopic Jar", "amount": 10, "icon": "Icon_Talent_Rankup_Rare_3.png"}],
        gold: 160000,
      },
      {
        node: "N7",
        stat: "HP +4.8%",
        unlock: "After E2",
        materials: [{"name": "Canopic Jar", "amount": 5, "icon": "Icon_Talent_Rankup_Rare_3.png"}],
        gold: 45000,
      },
      {
        node: "N8",
        stat: "ATK +4.8%",
        unlock: "After E2",
        materials: [{"name": "Canopic Jar", "amount": 5, "icon": "Icon_Talent_Rankup_Rare_3.png"}],
        gold: 45000,
      },
      {
        node: "N9",
        stat: "ATK +6.4%",
        unlock: "Lv 80",
        materials: [{"name": "Canopic Jar", "amount": 10, "icon": "Icon_Talent_Rankup_Rare_3.png"}],
        gold: 160000,
      },
      {
        node: "N10",
        stat: "HP +6.4%",
        unlock: "Lv 75",
        materials: [{"name": "Canopic Jar", "amount": 10, "icon": "Icon_Talent_Rankup_Rare_3.png"}],
        gold: 160000,
      },
    ],
    levels: [
      {
        level: 2,
        gold: 2500,
        materials: [],
      },
      {
        level: 3,
        gold: 5000,
        materials: [{"name": "Frost Aether", "amount": 3, "icon": "Icon_Talent_Rankup_Ice_1.png"}],
      },
      {
        level: 4,
        gold: 10000,
        materials: [{"name": "Frost Aetherstone", "amount": 3, "icon": "Icon_Talent_Rankup_Ice_2.png"}],
      },
      {
        level: 5,
        gold: 20000,
        materials: [{"name": "Frost Aetherstone", "amount": 5, "icon": "Icon_Talent_Rankup_Ice_2.png"}],
      },
      {
        level: 6,
        gold: 30000,
        materials: [{"name": "Frost Aetherstone", "amount": 7, "icon": "Icon_Talent_Rankup_Ice_2.png"}],
      },
      {
        level: 7,
        gold: 45000,
        materials: [{"name": "Frost Aether Lany.", "amount": 3, "icon": "Icon_Talent_Rankup_Ice_3.png"}],
      },
      {
        level: 8,
        gold: 80000,
        materials: [{"name": "Frost Aether Lany.", "amount": 5, "icon": "Icon_Talent_Rankup_Ice_3.png"}, {"name": "Empress Mask", "amount": 1, "icon": "Icon_Talent_Rankup_Epic_2.png"}],
      },
      {
        level: 9,
        gold: 160000,
        materials: [{"name": "Frost Aether Lany.", "amount": 8, "icon": "Icon_Talent_Rankup_Ice_3.png"}, {"name": "Empress Mask", "amount": 1, "icon": "Icon_Talent_Rankup_Epic_2.png"}, {"name": "The Original Aether", "amount": 1, "icon": "Icon_Talent_Rankup_Special.png"}],
      },
      {
        level: 10,
        gold: 300000,
        materials: [{"name": "Frost Aether Lany.", "amount": 14, "icon": "Icon_Talent_Rankup_Ice_3.png"}, {"name": "Empress Mask", "amount": 1, "icon": "Icon_Talent_Rankup_Epic_2.png"}, {"name": "The Original Aether", "amount": 1, "icon": "Icon_Talent_Rankup_Special.png"}],
      },
    ],
  },
  skills: {
    normal:     {
      name: "Yawning Bubbles",
      cooldown: "2.0s",
      description: "Deals ice damage equal to 120% ATK to the targeted enemy.",
      template: "Deals ice damage equal to {0} ATK to the targeted enemy.",
      levelValues: [["55%"], ["60%"], ["65%"], ["70%"], ["75%"], ["80%"], ["85%"], ["90%"], ["95%"], ["100%"], ["105%"], ["110%"], ["115%"], ["120%"]],
    },
    auto:     {
      name: "Tuck Everyone In",
      cooldown: "10.0s",
      description: "Immediately restores HP equal to 382.2% of Paimon's ATK + 800 to all allies and grants [Dream Quilt] for 8 seconds.\n[Dream Quilt]: Increases DEF by 35% and reduces damage taken by 15%. Its normal and enhanced forms cannot stack. The normal form cannot replace or extend an active enhanced form.",
      template: "Immediately restores HP equal to {0} of Paimon's ATK + {1} to all allies and grants [Dream Quilt] for 8 seconds.\n[Dream Quilt]: Increases DEF by 35% and reduces damage taken by 15%. Its normal and enhanced forms cannot stack. The normal form cannot replace or extend an active enhanced form.",
      levelValues: [["180%", "800"], ["195.6%", "867"], ["211.1%", "933"], ["226.7%", "1000"], ["242.2%", "1067"], ["257.8%", "1133"], ["273.3%", "1200"], ["288.9%", "1267"], ["304.4%", "1333"], ["320%", "1400"], ["335.6%", "1467"], ["351.1%", "1533"], ["366.7%", "1600"], ["382.2%", "1667"]],
    },
    ultimate:     {
      name: "All Aboard the Nap Express",
      energyCost: "3",
      cooldown: "5.0s",
      description: "All allies gain a shield equal to 34.4% of Paimon's Max HP and recover 5.9% of her Max HP once per second for 5 seconds, for a total of 5 heals.\nAlso grants enhanced [Dream Quilt] for 8 seconds: increases DEF by 35% and reduces damage taken by 30%, replacing the normal form.\nApplies [Snoring] to all enemies for 6 seconds, increasing all skill cooldowns by 15%. This effect does not stack.",
      template: "All allies gain a shield equal to {0} of Paimon's Max HP and recover {1} of her Max HP once per second for 5 seconds, for a total of 5 heals.\nAlso grants enhanced [Dream Quilt] for 8 seconds: increases DEF by 35% and reduces damage taken by 30%, replacing the normal form.\nApplies [Snoring] to all enemies for 6 seconds, increasing all skill cooldowns by 15%. This effect does not stack.",
      levelValues: [["20%", "3%"], ["21.1%", "3.2%"], ["22.2%", "3.4%"], ["23.3%", "3.7%"], ["24.4%", "3.9%"], ["25.6%", "4.1%"], ["26.7%", "4.3%"], ["27.8%", "4.6%"], ["28.9%", "4.8%"], ["30%", "5%"], ["31.1%", "5.2%"], ["32.2%", "5.4%"], ["33.3%", "5.7%"], ["34.4%", "5.9%"]],
    },
    passive:     {
      name: "Dream Shift",
      description: "At the start of battle, all allies gain 36.7% Max HP. Each ally gains a shield equal to 30% of their own Max HP, 2 stacks of [Dream Sand], and 1 [Dream Double] rescue charge.\nWhile Paimon is alive, each ally without [Awake] gains 1 stack of [Dream Sand] at most once every 3 seconds.\nWhen another ally casts an Ultimate while holding at least 2 stacks of [Dream Sand], they spend 2 stacks to heal the living ally with the lowest current HP percentage for 431.1% of Paimon's ATK + 1911. The caster gains a shield equal to 15% of Paimon's Max HP and [Awake]. Paimon's own Ultimate does not trigger this support.\nAfter an ally takes an attack, if their HP is 50% or lower and they hold at least 2 stacks of [Dream Sand], they spend 2 stacks to trigger emergency recovery. Emergency recovery removes 1 stack of each debuff, damage-over-time status, and control effect from that ally, heals them for 733.3% of Paimon's ATK + 4400, and grants them a shield equal to 10% of Paimon's Max HP and [Awake]. Both emergency recovery and Ultimate support require Paimon to be alive. Emergency recovery can trigger at most once every 0.05 seconds per ally.\n[Dream Sand]: Each stack grants 20% DEF, 10% damage reduction, and 36.7% healing received. Up to 2 stacks, with no time limit.\n[Awake]: Increases damage dealt by 20% for 6 seconds. Dream Sand cannot be gained during this state, but existing stacks can still be consumed to trigger Ultimate support or emergency recovery when their conditions are met. Ultimate support and emergency recovery spend the same Dream Sand.\n[Dream Double]: On taking lethal damage or when an attack leaves the holder at 1 HP, consumes 1 rescue charge to keep the holder at 1 HP, restore HP equal to 150% of their own Max HP, and grant [Tenacity] for 5 seconds. Each ally can be rescued up to once per battle, even after Paimon falls. This rescue can trigger together with Dream Sand emergency recovery on the same hit.\n[Tenacity]: HP cannot fall below 1.",
      template: "At the start of battle, all allies gain {0} Max HP. Each ally gains a shield equal to 30% of their own Max HP, 2 stacks of [Dream Sand], and 1 [Dream Double] rescue charge.\nWhile Paimon is alive, each ally without [Awake] gains 1 stack of [Dream Sand] at most once every 3 seconds.\nWhen another ally casts an Ultimate while holding at least 2 stacks of [Dream Sand], they spend 2 stacks to heal the living ally with the lowest current HP percentage for {1} of Paimon's ATK + {2}. The caster gains a shield equal to 15% of Paimon's Max HP and [Awake]. Paimon's own Ultimate does not trigger this support.\nAfter an ally takes an attack, if their HP is 50% or lower and they hold at least 2 stacks of [Dream Sand], they spend 2 stacks to trigger emergency recovery. Emergency recovery removes 1 stack of each debuff, damage-over-time status, and control effect from that ally, heals them for {3} of Paimon's ATK + {4}, and grants them a shield equal to 10% of Paimon's Max HP and [Awake]. Both emergency recovery and Ultimate support require Paimon to be alive. Emergency recovery can trigger at most once every 0.05 seconds per ally.\n[Dream Sand]: Each stack grants 20% DEF, 10% damage reduction, and {5} healing received. Up to 2 stacks, with no time limit.\n[Awake]: Increases damage dealt by 20% for 6 seconds. Dream Sand cannot be gained during this state, but existing stacks can still be consumed to trigger Ultimate support or emergency recovery when their conditions are met. Ultimate support and emergency recovery spend the same Dream Sand.\n[Dream Double]: On taking lethal damage or when an attack leaves the holder at 1 HP, consumes 1 rescue charge to keep the holder at 1 HP, restore HP equal to 150% of their own Max HP, and grant [Tenacity] for 5 seconds. Each ally can be rescued up to once per battle, even after Paimon falls. This rescue can trigger together with Dream Sand emergency recovery on the same hit.\n[Tenacity]: HP cannot fall below 1.",
      levelValues: [["15%", "200%", "900", "300%", "1800", "15%"], ["16.7%", "217.8%", "978", "333.3%", "2000", "16.7%"], ["18.3%", "235.6%", "1056", "366.7%", "2200", "18.3%"], ["20%", "253.3%", "1133", "400%", "2400", "20%"], ["21.7%", "271.1%", "1211", "433.3%", "2600", "21.7%"], ["23.3%", "288.9%", "1289", "466.7%", "2800", "23.3%"], ["25%", "306.7%", "1367", "500%", "3000", "25%"], ["26.7%", "324.4%", "1444", "533.3%", "3200", "26.7%"], ["28.3%", "342.2%", "1522", "566.7%", "3400", "28.3%"], ["30%", "360%", "1600", "600%", "3600", "30%"], ["31.7%", "377.8%", "1678", "633.3%", "3800", "31.7%"], ["33.3%", "395.6%", "1756", "666.7%", "4000", "33.3%"], ["35%", "413.3%", "1833", "700%", "4200", "35%"], ["36.7%", "431.1%", "1911", "733.3%", "4400", "36.7%"]],
    },
  },
  teamSkill: {
    name: "Steampark Nap Time",
    description: "At the start of battle, all allies gain 25% ATK, 25% Max HP, and 25% healing received. Paimon's healing dealt increases by 30%.\nAt the start of battle, for every 500 ATK Paimon has, her healing dealt increases by 10%, up to 7 times.\nAt the start of battle, for every 500 ATK Paimon has, all allies' damage taken decreases by 5%, up to 7 times.",
    requirements: {
      faction: "Bikta",
      element: "Ice",
      alternativeConditions: "Team contains 2 Bikta characters or 2 Ice characters",
    },
  },
  awakenings: [
    {
      level: 1,
      effect: "The first Ultimate costs no Energy. At the start of battle, all allies gain [Absolute Defense] for 2 seconds.\n[Absolute Defense]: All damage taken is reduced to 0 while this effect lasts.",
    },
    {
      level: 2,
      effect: "All allies gain 20% Max HP. The maximum and starting stacks of [Dream Sand] increase from 2 to 4. Each Ultimate support or emergency recovery still consumes only 2 stacks.\nRemaining Dream Sand continues to grant its bonuses during [Awake] and can still be consumed to trigger Ultimate support or emergency recovery when their conditions are met. Dream Sand cannot be gained during [Awake].",
    },
    {
      level: 3,
      effect: "Normal Attack, Skill, Ultimate, and Passive levels increase by 2.",
    },
    {
      level: 4,
      effect: "Increases Paimon's ATK by 35%. Allies with [Awake] gain 10% to all Resistances while it lasts.\nExtends the duration of [Absolute Defense] granted to all allies at the start of battle from 2 to 3 seconds.",
    },
    {
      level: 5,
      effect: "Normal Attack, Skill, Ultimate, and Passive levels increase by 2.",
    },
    {
      level: 6,
      effect: "All allies gain 15% to all Resistances. Each ally can be rescued by [Dream Double] up to twice per battle, and its [Tenacity] lasts 8 seconds.",
    },
  ],
  memoryCard: {
    name: "Midnight Pact",
    image: "Paimoncard.png",
    stats: {
      hp: "6,000",
      attack: "600",
      defense: "600",
    },
    effects: [  // awakening levels 1-5
      "Increases the wearer's ATK by 20% and all allies' Max HP and DEF by 20%.\nWhen the wearer casts a Skill, grants all allies 3 stacks of [Restful Sleep]. Casting an Ultimate grants 2 stacks. Multiple heals or hits from the same cast do not grant additional stacks.\n[Restful Sleep]: Reduces damage taken by 0.8% per stack, up to 15 stacks, with no time limit.",
      "Increases the wearer's ATK by 23% and all allies' Max HP and DEF by 24%.\nWhen the wearer casts a Skill, grants all allies 3 stacks of [Restful Sleep]. Casting an Ultimate grants 2 stacks. Multiple heals or hits from the same cast do not grant additional stacks.\n[Restful Sleep]: Reduces damage taken by 1.6% per stack, up to 15 stacks, with no time limit.",
      "Increases the wearer's ATK by 26.5% and all allies' Max HP and DEF by 28%.\nWhen the wearer casts a Skill, grants all allies 3 stacks of [Restful Sleep]. Casting an Ultimate grants 2 stacks. Multiple heals or hits from the same cast do not grant additional stacks.\n[Restful Sleep]: Reduces damage taken by 2.4% per stack, up to 15 stacks, with no time limit.",
      "Increases the wearer's ATK by 30% and all allies' Max HP and DEF by 32%.\nWhen the wearer casts a Skill, grants all allies 3 stacks of [Restful Sleep]. Casting an Ultimate grants 2 stacks. Multiple heals or hits from the same cast do not grant additional stacks.\n[Restful Sleep]: Reduces damage taken by 3.2% per stack, up to 15 stacks, with no time limit.",
      "Increases the wearer's ATK by 33.5% and all allies' Max HP and DEF by 40%.\nWhen the wearer casts a Skill, grants all allies 3 stacks of [Restful Sleep]. Casting an Ultimate grants 2 stacks. Multiple heals or hits from the same cast do not grant additional stacks.\n[Restful Sleep]: Reduces damage taken by 4% per stack, up to 15 stacks, with no time limit.",
    ],
    restriction: "Only effective for Healer",
  },
  tags: [
    "Shield",
    "Healing",
    "Energy",
    "Damage Reduction",
    "DEF",
    "Ice Damage",
  ],
};

export const paimonSEO = {
  title: `Paimon - Zone Nova Character Guide | GachaWiki`,
  description: `Complete guide for Paimon, a SSR Ice Healer in Zone Nova. Includes skills, awakenings, the Midnight Pact memory card, and optimal build strategies.`,
};

export default paimonData;