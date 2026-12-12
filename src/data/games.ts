// Central games registry — the single source of truth for game identity.
// Every other layer (consts.ts, game-navigation.ts, clock/landing.js) references
// this instead of re-declaring id/name/image/url/themeColor.

import RGIcon from '../assets/images/games/rebellion-gilgamesh/gameimg/Icon1.jpg';

import LastOriginGlobalIcon from '../assets/images/games/last-origin-global/gameimg/icon.jpg';
import { r2Url } from './r2-config.js';

export interface Game {
  id: string; // kebab-case key, e.g. 'zone-nova' — the single key everywhere
  name: string; // short English display name
  slug: string; // URL slug (=== id for all games)
  description: string; // one-line tagline for the guides index card
  image: string | ImageMetadata; // imported Astro asset OR public path string
  url: string; // '/guides/<game>/'
  status: 'active' | 'coming-soon';
  themeColor: string; // hex color, moved in from consts.ts
  damageKValue?: number; // damage formula coefficient, only zone-nova sets it
  sections: string[]; // short section labels for the guides index teaser
}

export const GAMES: Game[] = [
  {
    id: 'rebellion-gilgamesh',
    name: 'Rebellion Gilgamesh',
    slug: 'rebellion-gilgamesh',
    description: 'Fantasy RPG • Characters • Club Management • Special Moves',
    image: RGIcon,
    url: '/guides/rebellion-gilgamesh/',
    status: 'active',
    themeColor: '#c26b6b',
    sections: ['Characters', 'Club Management', 'Special Moves', 'Story', 'Events'],
  },
  {
    id: 'zone-nova',
    name: 'Zone Nova',
    slug: 'zone-nova',
    description: 'Characters • Runes • Rifts • Crafting • Updates',
    image: 'https://k2b1c5ab57ed98e51.gachawiki.info/zone-nova/zonenova.jpg',
    url: '/guides/zone-nova/',
    status: 'active',
    themeColor: '#4a90e2',
    damageKValue: 972.95,
    sections: ['Characters', 'Memories', 'Rifts', 'Runes', 'Crafting', 'Updates'],
  },
  {
    id: 'silver-and-blood',
    name: 'Silver and Blood',
    slug: 'silver-and-blood',
    description: 'Character guides and game mechanics',
    image: '/images/games/silver-and-blood/main-images/silver-and-blood-main4.jpg',
    url: '/guides/silver-and-blood/',
    status: 'active',
    themeColor: '#5a7ba7',
    damageKValue: 1300,
    sections: ['Characters', 'Equipment', 'Stories'],
  },
  {
    id: 'horizon-walker',
    name: 'Horizon Walker',
    slug: 'horizon-walker',
    description:
      'Post-apocalyptic RPG: Transcend mortality as a Chosen Human and battle Forsaken Entities through dimensional rifts',
    image: r2Url('horizon-walker', 'gameimg/gameicon.jpg'),
    url: '/guides/horizon-walker/select/',
    status: 'active',
    themeColor: '#e8a547',
    sections: ['Chosen Humans', 'Tier List', 'Rift Combat', 'Transcendence', 'Survivor Resources'],
  },
  {
    id: 'stella-sora',
    name: 'Stella Sora',
    slug: 'stella-sora',
    description: 'Fantasy RPG • Nova Continent Exploration • Trekker Collection • Top-Down Action',
    image: r2Url('stella-sora', 'gameimg/Icon.jpg'),
    url: '/guides/stella-sora/',
    status: 'active',
    themeColor: '#7dd3fc',
    sections: ['Characters', 'Combat', 'Monoliths', 'Trekkers', 'Resources'],
  },
  {
    id: 'busty-burst',
    name: 'Busty Burst Fantasy',
    slug: 'busty-burst',
    description: 'Fantasy RPG • Character Guides • Game Systems • Strategies',
    image: 'https://k2b1c5ab57ed98e51.gachawiki.info/busty-burst/BG/Icon.webp',
    url: '/guides/busty-burst/',
    status: 'active',
    themeColor: '#FF1493',
    sections: ['Beginner Guide', 'Tier List', 'Game Systems', 'Redeem Codes', 'Events'],
  },
  {
    id: 'taimanin-squad',
    name: 'Taimanin Squad',
    slug: 'taimanin-squad',
    description: 'Collecting RPG • Taimanin Franchise • Character Collection • Now on Steam',
    image: r2Url('taimanin-squad', 'gameimg/icon.jpg'),
    url: '/guides/taimanin-squad/',
    status: 'active',
    themeColor: '#6b5b7a',
    sections: ['Characters', 'Equipment', 'Guides', 'Resources'],
  },
  {
    id: 'star-savior',
    name: 'Star Savior',
    slug: 'star-savior',
    description: 'Turn-Based RPG • 43 Characters • Nova Burst • Limit Break',
    image: '/images/games/star-savior/icon.png',
    url: '/guides/star-savior/',
    status: 'active',
    themeColor: '#5b4a9e',
    sections: ['Characters', 'Nova Burst', 'Limit Break', 'Star Grades'],
  },
  {
    id: 'last-origin-global',
    name: 'Last Origin Global',
    slug: 'last-origin-global',
    description: 'Turn-Based Strategy RPG • Bioroid Squad Building • 3x3 Grid Combat',
    image: LastOriginGlobalIcon,
    url: '/guides/last-origin-global/',
    status: 'active',
    themeColor: '#e63946',
    sections: ['Characters', 'Tier List', 'Equipment', 'Release Timeline'],
  },
  {
    id: 'make-drama',
    name: 'Make Drama',
    slug: 'make-drama',
    description: 'Mobile Action Defense RPG • Wemade Connect • Pre-Registration • 10 Characters Revealed',
    image: 'https://k2b1c5ab57ed98e51.gachawiki.info/make-drama/icon.png',
    url: '/guides/make-drama/',
    status: 'coming-soon',
    themeColor: '#34d399',
    sections: ['Characters', 'Factions', 'Elements', 'Pre-Registration'],
  },
  {
    id: 'majo',
    name: 'MAJO: Witches Night',
    slug: 'majo',
    description: 'Strategy RPG • Witch Contracts • Real-Time Vertical Combat',
    image: 'https://k2b1c5ab57ed98e51.gachawiki.info/majo/icon.webp?v=2',
    url: '/guides/majo/select/',
    status: 'active',
    themeColor: '#8577a8',
    sections: ['Characters', 'Items', 'Gacha', 'Skills'],
  },
  {
    id: 'desire-immortal-realm',
    name: 'Desire Immortal Realm',
    slug: 'desire-immortal-realm',
    description: 'Chinese Xianxia RPG • 40 Heroines • Tower Defense • Star-Tier Progression',
    image: '/images/games/desire-immortal-realm/icon.png',
    url: '/guides/desire-immortal-realm/',
    status: 'active',
    themeColor: '#3d5a6c',
    sections: ['Characters', 'Classes', 'Stats', 'Skills'],
  },
  {
    id: 'muv-luv-girls-garden',
    name: 'Muv-Luv Girls Garden',
    slug: 'muv-luv-girls-garden',
    description:
      'Idle RPG • Muv-Luv Series • 48 Students • 96 Style Cards • Japan + Worldwide Steam',
    image: r2Url('muv-luv-girls-garden', 'gameimg/icon.webp'),
    url: '/guides/muv-luv-girls-garden/',
    status: 'active',
    themeColor: '#FA3C8C',
    sections: ['Characters', 'Banners', 'Card Styles', 'Redeem Codes'],
  },
  {
    id: 'agent-x',
    name: 'Agent X',
    slug: 'agent-x',
    description: 'Spy RPG • 36 Agents • Squad Combat • P.R.I.S.M. vs The Fallen',
    image: 'https://k2b1c5ab57ed98e51.gachawiki.info/agent-x/gameimg/icon-3001.webp',
    url: '/guides/agent-x/',
    status: 'active',
    themeColor: '#d4a017',
    sections: ['Agents', 'Gacha', 'Elements', 'Roles'],
  },
  {
    id: 'gene-sys-adam',
    name: 'Gene-Sys: Adam',
    slug: 'gene-sys-adam',
    description: 'Noir Revenge RPG • 39 Characters • Squad Combat',
    image: 'https://k2b1c5ab57ed98e51.gachawiki.info/gene-sys-adam/a000_01_Icon_Texture.webp',
    url: '/guides/gene-sys-adam/select/',
    status: 'active',
    themeColor: '#b02a37',
    sections: ['Characters', 'Tier List'],
  },
  {
    id: 'brown-dust-2',
    name: 'Brown Dust 2',
    slug: 'brown-dust-2',
    description: 'Turn-Based RPG • 87 Characters • 189 Costumes • 5 Elements',
    image: 'https://k2b1c5ab57ed98e51.gachawiki.info/brown-dust-2/gameimg/icon2.png',
    url: '/guides/brown-dust-2/',
    status: 'active',
    themeColor: '#b89a5e',
    sections: ['Characters', 'Costumes', 'Elements'],
  },
  {
    id: 'twinkle-star-knights-x',
    name: 'Twinkle Star Knights X',
    slug: 'twinkle-star-knights-x',
    description: 'RPG • EROLABS • Pre-Registration • 5 Characters Revealed',
    image: r2Url('twinkle-star-knights-x', 'gameimg/icon.webp'),
    url: '/guides/twinkle-star-knights-x/',
    status: 'coming-soon',
    themeColor: '#e8368f',
    sections: ['Characters', 'Pre-Registration'],
  },
  {
    id: 'star-lusts',
    name: 'Star Lusts',
    slug: 'star-lusts',
    description: 'Bullet Hell Shmup RPG • EROLABS • 99 Characters • 5 Elements',
    image: 'https://k2b1c5ab57ed98e51.gachawiki.info/star-lusts/gameimg/apkiconxf.webp',
    url: '/guides/star-lusts/',
    status: 'active',
    themeColor: '#9DB4E8',
    sections: ['Characters'],
  },
  {
    id: 'edens-ritter-grenze',
    name: "Eden's Ritter Grenze",
    slug: 'edens-ritter-grenze',
    description: 'Dark Fantasy RPG • DMM • Unofficial English Translation',
    image: 'https://k2b1c5ab57ed98e51.gachawiki.info/edens-ritter-grenze/gameimg/icon-apk.png',
    url: '/guides/edens-ritter-grenze/',
    status: 'active',
    themeColor: '#c8a04a',
    sections: ['English Translation'],
  },
];

export function getGameById(id: string): Game | undefined {
  return GAMES.find(game => game.id === id);
}

export function getAllGames(): Game[] {
  return GAMES;
}
