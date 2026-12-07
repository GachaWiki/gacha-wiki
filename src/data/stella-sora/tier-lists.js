// Stella Sora Tier List Data
// Characters ranked by game mode and overall performance

import { STELLA_SORA_CHARACTERS } from './characters.js';

// Helper function to find character by name (case-insensitive)
// Prefers exact matches, then partial matches
const findCharacter = name => {
  const normalizedName = name.toLowerCase().trim();

  // First try exact match
  const exactMatch = STELLA_SORA_CHARACTERS.find(
    char => char.name.toLowerCase() === normalizedName
  );
  if (exactMatch) return exactMatch;

  // Then try starts with (to handle "Snowish Laru" before "Laru")
  const startsWithMatch = STELLA_SORA_CHARACTERS.find(char =>
    char.name.toLowerCase().startsWith(normalizedName)
  );
  if (startsWithMatch) return startsWithMatch;

  // Finally try contains
  return STELLA_SORA_CHARACTERS.find(
    char =>
      char.name.toLowerCase().includes(normalizedName) ||
      normalizedName.includes(char.name.toLowerCase())
  );
};

// Helper function to process character list and return valid characters
const processCharacterList = names => {
  return names
    .map(name => findCharacter(name.trim()))
    .filter(char => char !== undefined) // Only include characters that exist
    .map(char => ({ ...char })); // Return character data
};

// Tier definitions for Stella Sora
export const TIER_DEFINITIONS = {
  SSS: {
    label: 'SSS',
    description:
      'SSS tier characters are top-tier, broken by themselves and dominate any content with minimal support!',
    color: '#FFD700', // Gold
  },
  SS: {
    label: 'SS',
    description:
      'SS tier characters are exceptional performers who shine brightly and can carry teams with proper support.',
    color: '#9333EA', // Purple
  },
  S: {
    label: 'S',
    description:
      'S tier characters are strong and reliable team members who perform well in most content.',
    color: '#3B82F6', // Blue
  },
  A: {
    label: 'A',
    description:
      'A tier characters are solid picks that can fill specific roles well but may need team support.',
    color: '#10B981', // Green
  },
};

// Game mode definitions
export const GAME_MODES = {
  OVERALL: {
    id: 'overall',
    name: 'Overall Tier List',
    description: 'Complete character ranking based on overall performance across all game modes.',
  },
  STORY: {
    id: 'story',
    name: 'Story & Exploration',
    description:
      'Best characters for clearing story content, exploration, and general progression.',
  },
  MONOLITH: {
    id: 'monolith',
    name: 'Monolith',
    description: 'Top performers for Monolith content and high-end challenges.',
  },
  SUPPORT: {
    id: 'support',
    name: 'Support Characters',
    description: "Best support characters to enhance your main Trekker's performance.",
  },
};

// Character lists for tier rankings (all 43 characters, post-v2.2 meta)
// 5-Star: Kaede, Leafia, Firstlight Noya, Nanoha, Freesia, Minova, Nazuka, Fuyuka, Mistique, Chixia, Chitose, Gerie, Shia, Nazuna, Snowish Laru, Springseek Coronis, Wraith, Donna, Chaton, Firefly, Eleanor, Sparkla, Otoha, Karin, Suntide Willow, Allie, Firenze
// 4-Star: Amber, Tilia, Kasimira, Iris, Noya, Shimiao, Ridge, Jinglin, Coronis, Canace, Ann, Flora, Teresa, Cosette, Caramel, Laru
// Placements synthesized from cross-community consensus (Oct 2026, post v2.0):
// AppMedia + Game8 (JP, Oct 22), Gamemeca + DC Inside + Arca.live (KR, Oct 20),
// Kaiden.gg (EN, Oct 20), Bahamut team-strength one-pager + bilibili guides (CN/TW, Oct 20)
// 2026-12-07: Leafia + Kaede placed from post-release sources (Dec 1 to 7):
// Game8 JP tier list (Leafia main B / support S, Kaede main A / support SS),
// kazena KR guide (Leafia support S / main B), Bahamut team-strength sheet
// (Leafia teams 6th and 7th of 13, Chaton + Kaede fire team 5th of 13).
// Leafia is an earth-only support: every source runs her in the support slot of a
// Nazuna mark team or a Sparkla skill-damage team, and owners of Springseek Coronis
// rate her a sidegrade. Kaede's placement is provisional (3 days of data): top fire
// support behind Chaton, unproven as a main and little use to Fuyuka's ult build.
// 2026-10-31: Otoha + Suntide Willow raised to SSS (KR Gamemeca SS + TW Bahamut tower-8
// meta sheet: Otoha must-pull def-shred support, Suntide Willow Ventus core);
// Fuyuka lowered to SS (both KR and TW rate her a notch below Firstlight Noya);
// Firefly raised to SS (anniversary rerun banner unit, S everywhere in KR/JP);
// B tier merged into A (lowest tier is now A);
// Wraith, Eleanor, Donna, Snowish Laru, Springseek Coronis raised to SS;
// Firenze, Freesia, Flora, Cosette raised to S;
// Nanoha lowered to A
const OVERALL_CHARACTERS = {
  SSS: ['Firstlight Noya', 'Otoha', 'Suntide Willow'],
  SS: [
    'Fuyuka',
    'Allie',
    'Chitose',
    'Nazuka',
    'Shia',
    'Karin',
    'Chaton',
    'Sparkla',
    'Nazuna',
    'Firefly',
    'Wraith',
    'Eleanor',
    'Donna',
    'Snowish Laru',
    'Springseek Coronis',
    'Kaede',
  ],
  S: [
    'Gerie',
    'Minova',
    'Tilia',
    'Firenze',
    'Freesia',
    'Flora',
    'Cosette',
    'Leafia',
  ],
  A: [
    'Nanoha',
    'Chixia',
    'Mistique',
    'Ridge',
    'Ann',
    'Teresa',
    'Jinglin',
    'Amber',
    'Iris',
    'Kasimira',
    'Canace',
    'Noya',
    'Laru',
    'Caramel',
    'Coronis',
    'Shimiao',
  ],
};
const STORY_CHARACTERS = {
  SSS: ['Firstlight Noya', 'Nanoha'],
  SS: ['Fuyuka', 'Allie', 'Nazuna', 'Chitose', 'Shia', 'Chixia', 'Karin', 'Chaton'],
  S: [
    'Wraith',
    'Otoha',
    'Eleanor',
    'Firefly',
    'Sparkla',
    'Suntide Willow',
    'Snowish Laru',
    'Springseek Coronis',
    'Gerie',
    'Minova',
    'Mistique',
    'Freesia',
    'Donna',
    'Nazuka',
    'Leafia',
  ],
  A: [
    'Tilia',
    'Jinglin',
    'Teresa',
    'Cosette',
    'Flora',
    'Ann',
    'Firenze',
    'Ridge',
    'Canace',
    'Amber',
    'Iris',
    'Kasimira',
    'Noya',
    'Laru',
    'Caramel',
    'Coronis',
    'Shimiao',
    'Kaede',
  ],
};

const MONOLITH_CHARACTERS = {
  SSS: ['Firstlight Noya'],
  SS: ['Allie', 'Chitose', 'Shia', 'Fuyuka'],
  S: [
    'Sparkla',
    'Gerie',
    'Chaton',
    'Karin',
    'Wraith',
    'Eleanor',
    'Snowish Laru',
    'Suntide Willow',
    'Nazuna',
    'Otoha',
    'Firefly',
    'Kaede',
    'Leafia',
  ],
  A: [
    'Nazuka',
    'Minova',
    'Nanoha',
    'Mistique',
    'Donna',
    'Springseek Coronis',
    'Freesia',
    'Tilia',
    'Chixia',
    'Firenze',
    'Jinglin',
    'Ridge',
    'Cosette',
    'Flora',
    'Teresa',
    'Ann',
    'Amber',
    'Iris',
    'Kasimira',
    'Canace',
    'Noya',
    'Laru',
    'Caramel',
    'Coronis',
    'Shimiao',
  ],
};

const SUPPORT_CHARACTERS = {
  SSS: ['Nazuna'],
  SS: [
    'Suntide Willow',
    'Otoha',
    'Donna',
    'Springseek Coronis',
    'Snowish Laru',
    'Nazuka',
    'Gerie',
    'Minova',
    'Kaede',
  ],
  S: [
    'Firefly',
    'Tilia',
    'Chitose',
    'Chixia',
    'Eleanor',
    'Sparkla',
    'Freesia',
    'Flora',
    'Ann',
    'Iris',
    'Teresa',
    'Ridge',
    'Leafia',
  ],
  A: [
    'Firstlight Noya',
    'Allie',
    'Karin',
    'Chaton',
    'Wraith',
    'Firenze',
    'Fuyuka',
    'Shia',
    'Mistique',
    'Cosette',
    'Canace',
    'Jinglin',
    'Nanoha',
    'Coronis',
    'Kasimira',
    'Noya',
    'Laru',
    'Caramel',
    'Shimiao',
    'Amber',
  ],
};

// Process all character lists to create tier lists with valid characters
export const STELLA_SORA_TIER_LISTS = {
  [GAME_MODES.OVERALL.id]: {
    ...GAME_MODES.OVERALL,
    tiers: Object.entries(OVERALL_CHARACTERS).map(([tier, characters]) => ({
      tier,
      definition: TIER_DEFINITIONS[tier],
      characters: processCharacterList(characters),
    })),
  },

  [GAME_MODES.STORY.id]: {
    ...GAME_MODES.STORY,
    tiers: Object.entries(STORY_CHARACTERS).map(([tier, characters]) => ({
      tier,
      definition: TIER_DEFINITIONS[tier],
      characters: processCharacterList(characters),
    })),
  },

  [GAME_MODES.MONOLITH.id]: {
    ...GAME_MODES.MONOLITH,
    tiers: Object.entries(MONOLITH_CHARACTERS).map(([tier, characters]) => ({
      tier,
      definition: TIER_DEFINITIONS[tier],
      characters: processCharacterList(characters),
    })),
  },

  [GAME_MODES.SUPPORT.id]: {
    ...GAME_MODES.SUPPORT,
    tiers: Object.entries(SUPPORT_CHARACTERS).map(([tier, characters]) => ({
      tier,
      definition: TIER_DEFINITIONS[tier],
      characters: processCharacterList(characters),
    })),
  },
};

// Get tier list by game mode
export const getTierListByMode = modeId => {
  return STELLA_SORA_TIER_LISTS[modeId] || null;
};

// Get all available game modes
export const getAllGameModes = () => {
  return Object.values(GAME_MODES);
};

// Get character tier in specific mode
export const getCharacterTier = (characterName, modeId) => {
  const tierList = getTierListByMode(modeId);
  if (!tierList) return null;

  const character = findCharacter(characterName);
  if (!character) return null;

  for (const tier of tierList.tiers) {
    if (tier.characters.some(char => char.id === character.id)) {
      return {
        tier: tier.tier,
        definition: tier.definition,
        character: character,
      };
    }
  }

  return null;
};

// Get all SS tier and above characters
export const getTopTierCharacters = () => {
  const overallTierList = getTierListByMode(GAME_MODES.OVERALL.id);
  if (!overallTierList) return [];

  const topTiers = ['SSS', 'SS'];
  return overallTierList.tiers
    .filter(tier => topTiers.includes(tier.tier))
    .flatMap(tier => tier.characters);
};

// Tier list changelog
export const TIER_LIST_CHANGELOG = [];

export default STELLA_SORA_TIER_LISTS;
