// Yua Build - Zone Nova Character Build
// SSR Holy Disruptor - Skill and Ultimate lock with a Max HP-scaled combo skill
// Editorial content hand-curated 2026-12-10. Only the fields the Build section renders are kept
// (rune sets, rune stats, memory cards); card names must match the memory database exactly.

export const yuaBuild = {
    name: "Yua",
    role: "Disruptor",
    buildType: "Skill and Ultimate Lock Disruptor",
    recommendedMemoryCards: [
      {
        name: "The secret in summer",
        characterSpecific: true
      },
      {
        name: "The Knight and the Fuzzy",
        characterSpecific: false
      }
    ],
    alternativeMemoryCards: [
      {
        name: "A perfect makeup look?",
        characterSpecific: false
      },
      {
        name: "Nutrition Studies",
        characterSpecific: false
      }
    ],
    runes: {
      stats: [
        "HP %"
      ],
      additionalStats: [
        "Attack %"
      ],
      recommendedSets: [
        {
          name: "Iota 4-piece + Zane 2-piece",
          englishName: "Iota 4-piece + Zane 2-piece",
          mainRune: "Iota",
          secondaryRune: "Zane"
        }
      ],
      alternativeSets: [
        {
          name: "Zane 4-piece + Aether 2-piece",
          englishName: "Zane 4-piece + Aether 2-piece",
          mainRune: "Zane",
          secondaryRune: "Aether"
        }
      ]
    },
    mainStatsByPosition: {
      "1": {
        name: "Position 1: Fixed Main Stat",
        stat: "HP (Flat Value)",
        isFixed: true
      },
      "2": {
        name: "Position 2: Fixed Main Stat",
        stat: "Attack (Flat Value)",
        isFixed: true
      },
      "3": {
        name: "Position 3: Fixed Main Stat",
        stat: "Defense (Flat Value)",
        isFixed: true
      },
      "4": {
        name: "Position 4: Variable Main Stats",
        recommendedStat: "HP (%)"
      },
      "5": {
        name: "Position 5: Variable Main Stats",
        recommendedStat: "HP (%) / Holy Attribute Damage (%)"
      },
      "6": {
        name: "Position 6: Variable Main Stats",
        recommendedStat: "HP (%)"
      }
    }
  };
