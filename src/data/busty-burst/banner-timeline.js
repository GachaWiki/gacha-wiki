/**
 * Busty Burst Banner Timeline Data
 * Chronological record of all summon banners
 * Server: UTC timezone; rotations switch at 03:00 UTC since Nov 2026 (04:00 UTC from Jun to Oct 2026)
 */

export const bannerTimelineData = [
  // #60 - "Giant Beast Invasion" / Invincible Empress Gladys & Captain of the Vern Holy Knights Order Frigis (Dec 8 - Dec 22) - CURRENT
  {
    id: 'giant-beast-invasion-2026',
    title: '"Giant Beast Invasion" Event Summon',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: '[Invincible Empress] Gladys',
        rarity: 'SSR',
        type: 'Tank',
      },
      {
        name: '[Captain of the Vern Holy Knights Order] Frigis',
        rarity: 'SSR',
        type: 'Attacker',
      },
    ],
    startDate: '2026-12-08T03:00:00Z',
    endDate: '2026-12-22T03:00:00Z',
    description:
      '"Giant Beast Invasion" Event Summon! Limited-Time Paladin Rate Up! [Invincible Empress] Gladys and [Captain of the Vern Holy Knights Order] Frigis (SSR). Get 50 extra memories for the corresponding Paladin when you summon a featured Paladin!',
    note: 'Both units got their official EN kit text with the Dec 8 update (v1.0.31). Pickup heroes from game data (2163, 2164; DrawSetting 119). End time from game data (2026/12/22 03:00 UTC); start from the rotation switch on Dec 8.',
    status: 'current',
    image: 'banner-giant-beast-invasion',
  },
  // #59 - "1st Anniversary" Lucky Summon (Dec 8 - Dec 22) - CURRENT
  {
    id: '1st-anniversary-lucky-summon-2026',
    title: '"1st Anniversary" Lucky Summon',
    bannerType: 'event',
    featuredPaladins: [],
    startDate: '2026-12-08T03:00:00Z',
    endDate: '2026-12-22T03:00:00Z',
    description:
      '"1st Anniversary" Lucky Summon! Anniversary lucky draw summon. Guaranteed SR Paladin when performing a 10-pull!',
    note: 'Anniversary lucky summon (DrawSetting 121). Runs with the 1st Anniversary Roulette summon. End time from game data (2026/12/22 03:00 UTC); start from the rotation switch on Dec 8.',
    status: 'current',
    image: 'banner-1st-anniversary-lucky-summon',
  },
  // #58 - "Vern Founding Festival" rerun / Shamshel & Estiriel (Dec 1 - Dec 8) - CURRENT
  {
    id: 'vern-founding-festival-rerun-2026',
    title: '"Vern Founding Festival" Event Summon (Rerun)',
    bannerType: 'rerun',
    featuredPaladins: [
      {
        name: '[Festival Empress] Shamshel',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: '[Festival Attire] Estiriel',
        rarity: 'SSR',
        type: 'Support',
      },
    ],
    startDate: '2026-12-01T03:00:00Z',
    endDate: '2026-12-08T03:00:00Z',
    description:
      '"Vern Founding Festival" Event Summon rerun! Limited-Time Paladin Rate Up! [Festival Empress] Shamshel and [Festival Attire] Estiriel (SSR). Get 50 extra memories for the corresponding Paladin when you summon a featured Paladin.',
    note: 'Rerun of the launch banner (first run Dec 4 to Dec 18, 2025). Pickup heroes from game data (2068, 2069). Runs with the 1st Anniversary summons. End time from game data (2026/12/08 03:00 UTC); start from the rotation switch on Dec 1.',
    status: 'current',
    image: 'banner-vern-founding-festival-rerun',
  },
  // #57 - "1st Anniversary" Special Summon (Dec 1 - Dec 8) - CURRENT
  {
    id: '1st-anniversary-special-2026',
    title: '"1st Anniversary" Special Summon',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: 'Kaguya',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Ophelio',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Pastel',
        rarity: 'SSR',
        type: 'Support',
      },
      {
        name: 'Rosa',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Giselle',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Ruru',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Viatrice',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Priscilla',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Lilirara',
        rarity: 'SSR',
        type: 'Tank',
      },
      {
        name: 'Fionore',
        rarity: 'SSR',
        type: 'Tank',
      },
      {
        name: 'Raffine',
        rarity: 'SSR',
        type: 'Support',
      },
      {
        name: 'Lin',
        rarity: 'SSR',
        type: 'Attacker',
      },
    ],
    startDate: '2026-12-01T03:00:00Z',
    endDate: '2026-12-08T03:00:00Z',
    description:
      '"1st Anniversary" Special Summon! Rate up for twelve SSR Paladins: Kaguya, Ophelio, Pastel, Rosa, Giselle, Ruru, Viatrice, Priscilla, Lilirara, Fionore, Raffine and Lin. Guaranteed SR Paladin when performing a 10-pull.',
    note: 'Anniversary pickup with no new paladin. Pickup heroes from game data (DrawSetting 118). End time from game data (2026/12/08 03:00 UTC); start from the rotation switch on Dec 1.',
    status: 'current',
    image: 'banner-1st-anniversary-special',
  },
  // #56 - "1st Anniversary" First Acquisition SSR Guaranteed Summon (Dec 1 - Dec 8) - CURRENT
  {
    id: '1st-anniversary-ssr-guaranteed-2026',
    title: '"1st Anniversary" First Acquisition SSR Guaranteed Summon',
    bannerType: 'event',
    featuredPaladins: [],
    startDate: '2026-12-01T03:00:00Z',
    endDate: '2026-12-08T03:00:00Z',
    description:
      '"1st Anniversary" First Acquisition SSR Guaranteed Summon! Guaranteed to obtain one unsummoned SSR Paladin. Also includes 300 Memories for summoning Paladins.',
    note: 'Anniversary one-time summon (DrawSetting 117). End time from game data (2026/12/08 03:00 UTC); start from the rotation switch on Dec 1.',
    status: 'current',
    image: 'banner-1st-anniversary-ssr',
  },
  // #55 - "1st Anniversary" First Acquisition Limited SSR Guaranteed Summon (Dec 1 - Dec 8) - CURRENT
  {
    id: '1st-anniversary-limited-ssr-guaranteed-2026',
    title: '"1st Anniversary" First Acquisition Limited SSR Guaranteed Summon',
    bannerType: 'event',
    featuredPaladins: [],
    startDate: '2026-12-01T03:00:00Z',
    endDate: '2026-12-08T03:00:00Z',
    description:
      '"1st Anniversary" First Acquisition Limited SSR Guaranteed Summon! Guaranteed to obtain one unsummoned SSR Paladin. Also includes 300 Memories for summoning Paladins.',
    note: 'Anniversary one-time summon (DrawSetting 116). End time from game data (2026/12/08 03:00 UTC); start from the rotation switch on Dec 1.',
    status: 'current',
    image: 'banner-1st-anniversary-limited-ssr',
  },
  // #54 - "Villain Halloween" rerun / Shaharl & Soltina (Nov 17 - Dec 1) - ENDED
  {
    id: 'villain-halloween-rerun-2026',
    title: '"Villain Halloween" Event Summon (Rerun)',
    bannerType: 'rerun',
    featuredPaladins: [
      {
        name: '[The Strongest Witch] Shaharl',
        rarity: 'SSR',
        type: 'Support',
      },
      {
        name: '[Seductive Vampire] Soltina',
        rarity: 'SSR',
        type: 'Attacker',
      },
    ],
    startDate: '2026-11-17T03:00:00Z',
    endDate: '2026-12-01T03:00:00Z',
    description:
      '"Villain Halloween" Event Summon rerun! Limited-Time Paladin Rate Up! [The Strongest Witch] Shaharl and [Seductive Vampire] Soltina (SSR). Get 50 extra memories for the corresponding Paladin when you summon a featured Paladin.',
    note: 'Rerun of the March event (first run Mar 24 to Apr 7, 2026). Pickup heroes from game data (2081, 2082). Runs alongside "Lewd Fiend Halloween". End time from game data (2026/12/01 03:00 UTC); start from the rotation switch on Nov 17.',
    status: 'ended',
    image: 'banner-villain-halloween-rerun',
  },
  // #53 - "Lewd Fiend Halloween" / Katisha & Nue (Nov 17 - Dec 1) - ENDED
  {
    id: 'lewd-fiend-halloween-2026',
    title: '"Lewd Fiend Halloween" Event Summon',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: '[Plump Succubus] Katisha',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: '[Vampire of the Dark Night] Nue',
        rarity: 'SSR',
        type: 'Attacker',
      },
    ],
    startDate: '2026-11-17T03:00:00Z',
    endDate: '2026-12-01T03:00:00Z',
    description:
      '"Lewd Fiend Halloween" Event Summon! New Paladin Rate Up! [Plump Succubus] Katisha (SSR Wind Physical Attacker), a front-row succubus who charms three enemies and stuns her target, and [Vampire of the Dark Night] Nue (SSR Mind Physical Attacker), a mid-row vampire who bleeds and curses his target and amps Mind damage taken. Guaranteed SR Paladin when performing a 10-pull.',
    note: 'Katisha (characterId 2172) and Nue (characterId 2173), first banner pickups. Official EN skill text landed in the v1.0.30 APK (their pages previously carried fan translations: Mm, mmhmm~ mm...! / Ah wah wah, I\'m falling!? / Jaw Gate - Bloodstained Fang / Demon Eye Release / Strange Tale - Mountain of Corpses River of Blood renamed officially to mmm, mmmhn~mmm…… / Ah! Falling!? / Blood teeth / Evil eye open / Apocrypha: Mountain of Corpses, Bloody River). The heroes\' Title field reads "2024 Halloween", the JP-era event year. End time from game data (2026/12/01 03:00 UTC); start from the rotation switch on Nov 17.',
    status: 'ended',
    image: 'banner-lewd-fiend-halloween',
  },
  // #52 - "FANZINE" 5th / Steaming Dim Sum Lilirara (Nov 3 - Nov 17) - ENDED
  {
    id: 'fanzine-5th-2026',
    title: '"FANZINE" 5th Event Summon',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: '[Steaming Dim Sum] Lilirara',
        rarity: 'SSR',
        type: 'Attacker',
      },
    ],
    startDate: '2026-11-03T03:00:00Z',
    endDate: '2026-11-17T03:00:00Z',
    description:
      '"FANZINE" 5th Event Summon! New Paladin Rate Up! [Steaming Dim Sum] Lilirara (SSR Fire Physical Attacker), a front-row chef who regenerates ally HP, buffs hit-based physical damage and inflicts Burn with Fire damage taken UP on her ultimate. Guaranteed SR Paladin when performing a 10-pull.',
    note: 'Lilirara (characterId 2160), the 5th EN Fanzine banner pickup after Skateboarder Nue. The in-game banner name carries no ordinal; numbering follows the EN Fanzine series. Official EN skill text landed in the v1.0.30 APK (her page previously carried a fan translation: Lucky Kick / Eat lots, meow~♪ / Lucky Fortune Feast Kick renamed officially to Bringing good fortune / Eat a lot meow~♪ / Good Luck Feast). Two-week run with "Midsummer Sky Festival": end time from game data (2026/11/17 03:00 UTC); the event missions open 2026/11/03 03:00 UTC.',
    status: 'ended',
    image: 'banner-fanzine-5th',
  },
  // #49 - "Midsummer Sky Festival" / Viatrice & Raguen (Nov 3 - Nov 17) - ENDED
  {
    id: 'midsummer-sky-festival-2026',
    title: '"Midsummer Sky Festival" Event Summon',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: '[Fireworks Master of the Sky Festival] Viatrice',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: '[Swordsman of the Sky Festival] Raguen',
        rarity: 'SSR',
        type: 'Attacker',
      },
    ],
    startDate: '2026-11-03T03:00:00Z',
    endDate: '2026-11-17T03:00:00Z',
    description:
      '"Midsummer Sky Festival" Event Summon! New Paladin Rate Up! Viatrice (SSR Fire Magical Attacker), a back-row fireworks artisan whose volleys always hit, stun the crowd and shred enemy magic defense, and Raguen (SSR Light Physical Attacker), a front-row festival swordsman who silences targets and charms the nearest enemy. Guaranteed SR Paladin when performing a 10-pull.',
    note: 'Viatrice (characterId 2157) and Raguen (2158), first banner pickups. Official EN skill text landed with the Nov 3 hot-update (their pages previously carried fan translations: Pop it out! / Snap snap snap~!! / Fabulous Bang! Bang! Bang~!! renamed officially to Fire it! / Clack~Clack~Clack~!! / Spectacular Bang! Bang! Boom!! for Viatrice; Bern Sacred Sword Art - Courage Slash Vestment ver renamed to Vern Sacred Sword Art: Brave slash Yukata version for Raguen). The heroes\' Title field reads "2024 Sky Festival", the JP-era event year; EN receives the event in 2026. End time from game data (2026/11/17 03:00 UTC); start from the rotation switch on Nov 3 when "Entwined with the Wind" and "The Sun and the Moon" ended.',
    status: 'current',
    image: 'banner-midsummer-sky-festival',
  },
  // #48 - "Entwined with the Wind" / Lin (Oct 27 - Nov 3) - CURRENT
  {
    id: 'entwined-with-the-wind-2026',
    title: '"Entwined with the Wind" Event Summon',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: 'Lin',
        rarity: 'SSR',
        type: 'Attacker',
      },
    ],
    startDate: '2026-10-27T04:00:00Z',
    endDate: '2026-11-03T03:00:00Z',
    description:
      '"Entwined with the Wind" Event Summon! New Paladin Rate Up! Lin (SSR Wind Physical Attacker), a front-row lance duelist who sweeps enemies while her Gale effect amps her wind strikes, and buffs wind allies when 3+ team members are wind attribute. Guaranteed SR Paladin when performing a 10-pull.',
    note: 'Lin (characterId 2156), first banner pickup. Official EN skill text landed with the Oct 27 hot-update (her page previously carried a fan translation: Swift Wind Assault / Wind Wrap / Crouching Dragon Flying Spiral, renamed officially to Gale Strike / Wind Wrap / Winding Dragon\'s Cyclone; the 疾Wind buff is officially "Gale"). End time from game data (2026/11/03 03:00 UTC); start from the rotation switch on Oct 27. Runs concurrent with the second week of "The Sun and the Moon". After the event ends she is added to the "Tower of Trials Summon" pool (not the Otherworldly Summon); a future Tower of Trials event can drop her again, or she can be exchanged for 200 pity.',
    status: 'current',
    image: 'banner-entwined-with-the-wind',
  },
  // #47 - "The Sun and the Moon" / Bernadette & Adrienne (Oct 20 - Nov 3) - CURRENT
  {
    id: 'the-sun-and-the-moon-2026',
    title: '"The Sun and the Moon" Event Summon',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: 'Bernadette',
        rarity: 'SSR',
        type: 'Support',
      },
      {
        name: 'Adrienne',
        rarity: 'SSR',
        type: 'Support',
      },
    ],
    startDate: '2026-10-20T04:00:00Z',
    endDate: '2026-11-03T03:00:00Z',
    description:
      '"The Sun and the Moon" Event Summon! New Paladin Rate Up! Bernadette (SSR Wind Physical Support) and Adrienne (SSR Water Magic Support), a back-row singer duo. Guaranteed SR Paladin when performing a 10-pull.',
    note: 'Bernadette (characterId 2153) and Adrienne (characterId 2154), a two-week dual like "Bridal Blessing". Bernadette raises ally physical crit, hit-based physical damage and accuracy and drops enemy block; Adrienne is the magic counterpart, dropping enemy magic defense and accuracy with a chance to sleep. End time from game data (2026/11/03 03:00 UTC); start from the rotation switch on Oct 20 when the Oct 13 banners ended. Official EN skill text landed with the Oct 22 hot-update (their pages previously carried fan translations). Sharik (characterId 2155, SR Mind Physical Attacker) also shipped in this update but appears on no summon banner in the game data.',
    status: 'current',
    image: 'banner-the-sun-and-the-moon',
  },
  // #46 - "FANZINE" 4th / Skateboarder Nue (Oct 13 - Oct 20) - CURRENT
  {
    id: 'fanzine-4th-2026',
    title: '"FANZINE" 4th Event Summon',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: '[Skateboarder] Nue',
        rarity: 'SSR',
        type: 'Tank',
      },
    ],
    startDate: '2026-10-13T04:00:00Z',
    endDate: '2026-10-20T04:00:00Z',
    description:
      '"FANZINE" 4th Event Summon! New Paladin Rate Up! [Skateboarder] Nue (SSR Wind Physical Tank), a taunting frontline skater who stuns enemies and drops enemy physical and magic attacks. Guaranteed SR Paladin when performing a 10-pull.',
    note: 'Nue (characterId 2152), the 4th EN Fanzine banner pickup after Zilka. The in-game banner name carries no ordinal; numbering follows the EN Fanzine series. Official EN skill text landed with the Oct 13 hot-update (her page previously carried a fan translation). End time from game data (2026/10/20 04:00 UTC); start from the 7-day rotation switch on Oct 13.',
    status: 'current',
    image: 'banner-fanzine-4th',
  },
  // #45 - "Octo-Octo Beach Panic!!" rerun / Nerys & Theresia (Oct 13 - Oct 20) - CURRENT
  {
    id: 'octo-octo-beach-panic-rerun-2026',
    title: '"Octo-Octo Beach Panic!!" Event Summon (Rerun)',
    bannerType: 'rerun',
    featuredPaladins: [
      {
        name: '[Seductive High-Cut Swimsuit] Nerys',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: '[Killer☆Bikini] Theresia',
        rarity: 'SSR',
        type: 'Attacker',
      },
    ],
    startDate: '2026-10-13T04:00:00Z',
    endDate: '2026-10-20T04:00:00Z',
    description:
      '"Octo-Octo Beach Panic!!" Event Summon rerun! Limited-Time Paladin Rate Up! [Seductive High-Cut Swimsuit] Nerys and [Killer☆Bikini] Theresia (SSR). Get 50 extra memories for the corresponding Paladin when you summon a featured Paladin.',
    note: 'Rerun of the January beach event (first run Jan 13 to Jan 27, 2026, which also featured [Epic Fishing] Meinias as SR). Pickup heroes from game data (2077, 2078). Runs concurrently with the "FANZINE" 4th and "Octopus Empire\'s Counterattack" banners. End time from game data (2026/10/20 04:00 UTC).',
    status: 'current',
    image: 'banner-octo-octo-beach-panic-rerun',
  },
  // #44 - "Octopus Empire's Counterattack" / Shaty & Priscilla (Oct 6 - Oct 20) - CURRENT
  {
    id: 'octopus-empire-counterattack-2026',
    title: "\"Octopus Empire's Counterattack\" Event Summon",
    bannerType: 'event',
    featuredPaladins: [
      {
        name: '[Aiming for Your Heart] Shaty',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: '[Riding the Big Wave of Love] Priscilla',
        rarity: 'SSR',
        type: 'Attacker',
      },
    ],
    startDate: '2026-10-06T04:00:00Z',
    endDate: '2026-10-20T04:00:00Z',
    description:
      "\"Octopus Empire's Counterattack\" Event Summon! New Paladin Rate Up! [Aiming for Your Heart] Shaty (SSR Water Physical Attacker) and [Riding the Big Wave of Love] Priscilla (SSR Wind Physical Attacker). Guaranteed SR Paladin when performing a 10-pull.",
    note: 'Shaty (characterId 2149, renamed from Shati) and Priscilla (characterId 2150, retitled from "Big Wave surfing of Love") are the v1.0.26 event paladins. End time from game data (2026/10/20 04:00 UTC); start from the rotation switch on Oct 6 when Burst FES ended. Official EN skill text landed with the Oct 6 update. Gracie (characterId 2151) also shipped in this update but does not appear on any summon banner in the game data.',
    status: 'current',
    image: 'banner-octopus-empire-counterattack',
  },
  // #43 - "Burst FES" / Elaine (Sep 29 - Oct 6) - ENDED
  {
    id: 'burst-fes-elaine-2026',
    title: '"Burst FES" Special Event Summon',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: 'Elaine',
        rarity: 'SSR',
        type: 'Attacker',
      },
    ],
    startDate: '2026-09-29T04:00:00Z',
    endDate: '2026-10-06T04:00:00Z',
    description:
      '"Burst FES" Special Event Summon! New FES Paladin Rate Up! Elaine (SSR Dark Physical Attacker), a berserk swordswoman who trades her own HP for massive self buffs. Guaranteed SR Paladin when performing a 10-pull.',
    note: 'Elaine (characterId 2148), the second EN Burst FES limited paladin after Abigail (July). End time from game data (2026/10/06 04:00 UTC); start confirmed by the banner art (9/29 4:00 UTC). Official EN skill text landed in the Oct 1 hot-update.',
    status: 'current',
    image: 'banner-burst-fes-elaine',
  },
  // #42 - "Heaven and Hentai" / Raffine (Sep 15 - Sep 29) - ENDED
  {
    id: 'heaven-and-hentai-2026',
    title: '"Heaven and Hentai" Event Summon',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: 'Raffine',
        rarity: 'SSR',
        type: 'Support',
      },
    ],
    startDate: '2026-09-15T04:00:00Z',
    endDate: '2026-09-29T04:00:00Z',
    description:
      '"Heaven and Hentai" Event Summon! New Paladin Rate Up! Raffine (SSR Holy Magic Support). Guaranteed SR Paladin when performing a 10-pull.',
    note: 'Raffine (characterId 2147), the 300-Day Launch Anniversary paladin. End time from game data (2026/09/29 04:00 UTC); start from the rotation switch on Sep 15 alongside "The Cave Lurker".',
    status: 'ended',
    image: 'banner-heaven-and-hentai',
  },
  // #41 - 300-Day Good Luck Challenge (Sep 15 - Sep 29) - ENDED
  {
    id: 'anniversary-300day-good-luck-2026',
    title: '"300-Day Launch Anniversary" Good Luck Challenge Summon',
    bannerType: 'event',
    featuredPaladins: [],
    startDate: '2026-09-15T04:00:00Z',
    endDate: '2026-09-29T04:00:00Z',
    description:
      '300-Day Launch Anniversary Good Luck Challenge Summon! A special anniversary summon with unlimited resets: restart as many times as you want until you get the paladin you like!',
    note: 'Runs alongside the main "300-Day Launch Anniversary" Summon. End time from game data (2026/09/29 04:00 UTC); start from the rotation switch on Sep 15.',
    status: 'ended',
    image: 'banner-300day-good-luck',
  },
  // #40 - "The Cave Lurker" / Ilugio & Ange (Sep 15 - Sep 29) - ENDED
  {
    id: 'cave-lurker-2026',
    title: '"The Cave Lurker" Event Summon',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: 'Ilugio',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Ange',
        rarity: 'SSR',
        type: 'Attacker',
      },
    ],
    startDate: '2026-09-15T04:00:00Z',
    endDate: '2026-09-29T04:00:00Z',
    description:
      '"The Cave Lurker" Event Summon! New Paladin Rate Up! Ilugio (SSR Water Physical Attacker) and Ange (SSR Fire Magic Attacker). Guaranteed SR Paladin when performing a 10-pull.',
    note: 'Two-week event summon, end time from game data (2026/09/29 04:00 UTC), start from the rotation switch on Sep 15.',
    status: 'ended',
    image: 'banner-cave-lurker',
  },
  // #40 - 300-Day Launch Anniversary Summon (Sep 15 - Sep 29) - ENDED
  {
    id: 'anniversary-300day-2026',
    title: '"300-Day Launch Anniversary" Summon',
    bannerType: 'event',
    featuredPaladins: [],
    startDate: '2026-09-15T04:00:00Z',
    endDate: '2026-09-29T04:00:00Z',
    description:
      '300-Day Launch Anniversary Summon! A special anniversary summon with a guaranteed SSR Paladin. No single rate-up Paladin.',
    note: 'Anniversary special summon running alongside "The Cave Lurker". End time from game data (2026/09/29 04:00 UTC).',
    status: 'ended',
    image: 'banner-anniversary-300day',
  },
  // #39 - "FANZINE" 3rd / Alluring Naked Apron Zilka (Sep 8 - Sep 15) - ENDED
  {
    id: 'fanzine-3rd-2026',
    title: '"FANZINE" 3rd Event Summon',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: '[Alluring Naked Apron] Zilka',
        rarity: 'SSR',
        type: 'Attacker',
      },
    ],
    startDate: '2026-09-08T04:00:00Z',
    endDate: '2026-09-15T04:00:00Z',
    description:
      '"FANZINE" 3rd Event Summon! New Paladin Rate Up! [Alluring Naked Apron] Zilka (SSR Mind Magic Attacker). Guaranteed SR Paladin when performing a 10-pull.',
    note: '[Alluring Naked Apron] Zilka (characterId 2143). End time from game data (2026/09/15 04:00 UTC); start derived from the standard 7-day EN rotation like FANZINE 1st and 2nd.',
    status: 'ended',
    image: 'banner-fanzine-3rd',
  },
  // #38 - "Bridal Blessing" / Bride of Luck Theresia & Bride of Purity Giselle (Sep 1 - Sep 15) - ENDED
  {
    id: 'bridal-festival-2026',
    title: '"Bridal Blessing" Event Summon',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: '[The Bride of Luck] Theresia',
        rarity: 'SSR',
        type: 'Support',
      },
      {
        name: '[The Bride of Purity] Giselle',
        rarity: 'SSR',
        type: 'Attacker',
      },
    ],
    startDate: '2026-09-01T04:00:00Z',
    endDate: '2026-09-15T04:00:00Z',
    description:
      '"Bridal Blessing" Event Summon! Rate up for [The Bride of Luck] Theresia and [The Bride of Purity] Giselle. Every summer solstice the town holds the Bridal Festival, where three brides scatter flower petals to bring blessings of happiness, but the Lord of Zoakis is determined to ruin it.',
    note: 'Bridal Festival event. [The Bride of Seduction] Ophelio (characterId 2142) is NOT on the banner, she is obtained from the event itself (SR event reward). Two-week banner: end time from game data (2026/09/15 04:00 UTC).',
    status: 'ended',
    image: 'banner-bridal-festival',
  },
  // #37 - "No more bet" / Gil & Bonita (Aug 25 - Sep 1) - ENDED
  {
    id: 'no-more-bet-2026',
    title: '"No more bet" Event Summon',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: 'Gil',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Bonita',
        rarity: 'SSR',
        type: 'Support',
      },
    ],
    startDate: '2026-08-25T04:00:00Z',
    endDate: '2026-09-01T04:00:00Z',
    description:
      '"No more bet" Event Summon! Rate up for Gil and Bonita in casino attire. The two dealers invite you to the table: no more bets!',
    note: 'Casino-themed event summon featuring Gil (SSR Attacker) and Bonita (SSR Support). End time from game data; start derived from the standard 7-day EN rotation.',
    status: 'ended',
    image: 'banner-no-more-bet',
  },
  // #36 - Main Story Chapter 12 / Sirius (Aug 25 - Sep 1) - ENDED
  {
    id: 'main-story-12-2026',
    title: '"Main Story Chapter 12 Open" Event Summon',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: 'Sirius',
        rarity: 'SSR',
        type: 'Attacker',
      },
    ],
    startDate: '2026-08-25T04:00:00Z',
    endDate: '2026-09-01T04:00:00Z',
    description:
      '"Main Story Chapter 12 Open" Event Summon! New Paladin Rate Up! Sirius arrives with the opening of Main Story Chapter 12.',
    note: 'Sirius (SSR Attacker, characterId 2139) released alongside Main Story Chapter 12. End time from game data; start derived from the standard 7-day EN rotation.',
    status: 'ended',
    image: 'banner-main-story-12',
  },
  // #36 - FANZINE 2nd / Tempting Naked Apron Diana (Aug 11 - Aug 18) - ENDED
  {
    id: 'fanzine-2nd-2026',
    title: '"FANZINE" 2nd Event Summon',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: '[Tempting Naked Apron] Diana',
        rarity: 'SSR',
        type: 'Attacker',
      },
    ],
    startDate: '2026-08-11T04:00:00Z',
    endDate: '2026-08-18T03:00:00Z',
    description: '"FANZINE" 2nd Event Summon! New Paladin Rate Up! [Tempting Naked Apron] Diana. What if Diana were your beloved wife...? You\'ve come down with a cold and are lying in bed. By your side is your beloved wife, Diana, gently taking care of you. The next morning, you find her in the kitchen wearing nothing but an apron.',
    note: '[Tempting Naked Apron] Diana (SSR Light Physical Attacker, characterId 2134). Also features Competitive Battle FIRE and HARD difficulty for "Beast Huntress". Maintenance 2026/8/11 4:00-7:00 UTC.',
    status: 'current',
    image: 'banner-fanzine-2nd',
  },
  // #35 - Beast Huntress / Eva, Ines, Collie (Aug 1 - Aug 15) - ENDED
  {
    id: 'beast-huntress-2026',
    title: '"Beast Huntress" Event Summon',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: 'Eva',
        rarity: 'SSR',
        type: 'Tank',
      },
      {
        name: 'Ines',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Collie',
        rarity: 'SR',
        type: 'Attacker',
      },
    ],
    startDate: '2026-08-01T00:00:00Z',
    endDate: '2026-08-15T03:00:00Z',
    description: '"Beast Huntress" Event Summon! New Paladin Rate Up! Eva, the One-Strike Busty Beauty of Dominion. Ines, the Busty Archer Who Pierces Magical Beasts. Collie, the Busty Beast Dismantler. Three Beast Huntresses travel to Elron in search of magical beasts, and something is following them.',
    note: 'Burst Month Part.1 event. Eva (SSR Dark Physical Tank), Ines (SSR Dark Physical Attacker), and Collie (SR Wind Physical Attacker). New Paladins will be added to the Standard Banner after the event ends.',
    status: 'current',
    image: 'banner-beast-huntress',
  },
  // #34 - Burst Month / Oppai Month 2026 (Aug 1 - Aug 31) - ENDED
  {
    id: 'burst-month-2026',
    title: '"Burst Month" Special Event Summon',
    bannerType: 'event',
    featuredPaladins: [],
    startDate: '2026-08-01T00:00:00Z',
    endDate: '2026-08-31T23:59:59Z',
    description: 'August is the "Burst Month"! Divided into two parts: Part.1 (8/1 to 8/15) and Part.2 (8/16 to 8/31). Furthermore, there will be special events on 8/1, 8/18, and 8/28! Detailed information announced in-game on 8/1.',
    note: 'Month-long celebration event. Part.1: Aug 1-15, Part.2: Aug 16-31. Special events on Aug 1, Aug 18, and Aug 28.',
    status: 'current',
    image: 'banner-burst-month',
  },
  // #33 - FANZINE 1st / Fresh Out of the Pool Artia (Jul 28 - Aug 4) - ENDED
  {
    id: 'fanzine-1st-2026',
    title: '"FANZINE" 1st Event Summon',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: '[Fresh Out of the Pool] Artia',
        rarity: 'SSR',
        type: 'Attacker',
      },
    ],
    startDate: '2026-07-28T04:00:00Z',
    endDate: '2026-08-04T03:00:00Z',
    description: '"FANZINE" 1st Event Summon! New Paladin Rate Up! [Fresh Out of the Pool] Artia, a member of the swim team at Private Elron Academy, devoting herself to early morning training with her underclassman boyfriend before the preliminary tournament.',
    note: '[Fresh Out of the Pool] Artia (SSR Water Magic Attacker). Also features Competitive Battle MIND. Maintenance 2026/7/28 4:00-7:00 UTC.',
    status: 'ended',
    image: 'banner-fanzine-1st',
  },
  // #32 - Underboob Cheerleader (Jul 14 - Jul 28) - ENDED
  {
    id: 'underboob-cheerleader-2026',
    title: '"Underboob Cheerleader" Event Summon',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: '[Underboob Cheerleader] Gemini',
        rarity: 'SSR',
        type: 'Support',
      },
      {
        name: '[Underboob Cheerleader] Vanessa',
        rarity: 'SSR',
        type: 'Support',
      },
      {
        name: '[Underboob Cheerleader] Henrietti',
        rarity: 'SR',
        type: 'Support',
      },
    ],
    startDate: '2026-07-14T04:00:00Z',
    endDate: '2026-07-28T03:00:00Z',
    description: '"Underboob Cheerleader" Event Summon! Limited-Time Paladin Rate Up! Gemini, the Swing Dancer. Vanessa, the Thief Dancer. Henrietti, the Dance Appraiser. Three unlucky souls guided by Marina the fortune teller to a sacred festival dance.',
    note: '[Underboob Cheerleader] Gemini (SSR Wind Physical Support), Vanessa (SSR Water Magic Support), and Henrietti (SR Mind Physical Support). New Paladins will be added to the Standard Banner after the event ends.',
    status: 'ended',
    image: 'banner-underboob-cheerleader',
  },
  // #31 - Burst FES / Abigail (Jul 7 - Jul 14) - ENDED
  {
    id: 'burst-fes-2026',
    title: '"Burst FES" Special Event Summon',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: 'Abigail',
        rarity: 'SSR',
        type: 'Support',
      },
    ],
    startDate: '2026-07-07T04:00:00Z',
    endDate: '2026-07-14T03:00:00Z',
    description: '"Burst FES" Special Event Summon! New Paladin Rate Up! Abigail, the Sharp-Tongued and Rude Lady Doctor, highly skilled in healing magic, herbal medicine, and the practice of medicine.',
    note: 'Abigail (SSR Fire Physical Support). Also features Chapter 11 of the Main Story. Maintenance 2026/7/7 4:00-7:00 UTC.',
    status: 'ended',
    image: 'banner-burst-fes',
  },
  // #30 - Twin Witches / Nina (Jun 30 - Jul 7) - ENDED
  {
    id: 'twin-witches-2026',
    title: '"Twin Witches" Event Summon',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: 'Nina',
        rarity: 'SSR',
        type: 'Attacker',
      },
    ],
    startDate: '2026-06-30T04:00:00Z',
    endDate: '2026-07-07T03:00:00Z',
    description: 'New event "Twin Witches" Summon! Limited-Time Paladin Rate Up! Nina, the Witch Who Lost Her Confidence Through Repeated Failure, Ophelio\'s junior sent to bring her back to the Village of Witches.',
    note: 'Nina (SSR Water Magic Attacker). Also features rerun of "Beauty Witch · Party People☆" and Competitive Battle WIND. Maintenance 2026/6/30 4:00-7:00 UTC. Compensation: Crystals x100, AP x100.',
    status: 'ended',
    image: 'banner-twin-witches',
  },
  // #29 - Chapter 10 / Yaksha (Jun 23 - Jul 7) - ENDED
  {
    id: 'chapter-10-yaksha-2026',
    title: 'Main Story Chapter 10 Open Pick Up Summon',
    bannerType: 'new',
    featuredPaladins: [
      {
        name: 'Yaksha',
        rarity: 'SSR',
        type: 'Attacker',
      },
    ],
    startDate: '2026-06-23T04:00:00Z',
    endDate: '2026-07-07T03:00:00Z',
    description: 'Main Story Chapter 10 Open Pick Up Summon! New Paladin Rate Up! Yaksha, the Forgotten Assassin, the most skilled assassin among Shura\'s ranks.',
    note: 'Yaksha (SSR Dark Physical Attacker). Also features HARD difficulty for "Fat is Justice—No, the Devil" and rerun of "Blade of Judgment". Maintenance 2026/6/23 4:00-7:00 UTC.',
    status: 'ended',
    image: 'banner-chapter-10-yaksha',
  },
  // #25 - Fat is Justice—No, the Devil / Half Anniversary 3rd (Jun 16 - Jun 23) - ENDED
  {
    id: 'fat-is-justice-2026',
    title: '"Fat is Justice—No, the Devil" Event Summon',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: 'Raoul',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Cluul',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Beautia',
        rarity: 'SR',
        type: 'Support',
      },
    ],
    startDate: '2026-06-16T04:00:00Z',
    endDate: '2026-06-23T03:00:00Z',
    description: 'New event "Fat is Justice—No, the Devil" Summon! Limited-Time Paladin Rate Up! Raoul, the Chubby and Adorable Twin Paladin. Cluul, the Chubby and Stoic Twin Paladin. Beautia, the Health-Conscious Paladin of Love and Beauty.',
    note: 'Half Anniversary 3rd event. Raoul (SSR Mind Magic Attacker), Cluul (SSR Mind Magic Attacker), and Beautia (SR Mind Physical Support). Also features Competitive Battle MIND. Maintenance 2026/6/16 4:00-7:00 UTC. Compensation: Crystals x100, AP x100.',
    status: 'ended',
    image: 'banner-fat-is-justice',
  },
  // #24 - Project: Bunny / Half Anniversary 2nd (Jun 9 - Jun 23) - CURRENT
  {
    id: 'project-bunny-2026',
    title: '"Project: Bunny" Anniversary Limited Event Summon',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: '[Sweet Bunny] Artia',
        rarity: 'SSR',
        type: 'Support',
      },
    ],
    startDate: '2026-06-09T04:00:00Z',
    endDate: '2026-06-23T03:00:00Z',
    description: 'Anniversary Limited Event "Project: Bunny" Summon! Limited-Time Paladin Rate Up! [Sweet Bunny] Artia, who joins the Half Anniversary surprise celebration at the last minute.',
    note: 'Half Anniversary 2nd event. [Sweet Bunny] Artia (SSR Mind Magic Support). Maintenance 2026/6/9 4:00-7:00 UTC.',
    status: 'current',
    image: 'banner-project-bunny',
  },
  // #23 - Half Anniversary / Fionore (Jun 2 - Jun 9) - ENDED
  {
    id: 'half-anniversary-fionore-2026',
    title: '"Half Anniversary" Event Summon',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: 'Fionore',
        rarity: 'SSR',
        type: 'Tank',
      },
    ],
    startDate: '2026-06-02T04:00:00Z',
    endDate: '2026-06-09T03:00:00Z',
    description: 'Half Anniversary Event Summon! Limited-Time Paladin Rate Up! Fionore, the Ageless Beauty Aunt Eight Years Older, who returns to the role of Paladin after five years.',
    note: 'Half Anniversary 1st event. Fionore (SSR Light Physical Tank). Also features Tower of Trials "Resurrection of Mother\'s Milk", Competitive Battle WATER, and new Season Pass. Maintenance 2026/6/2 4:00-7:30 UTC.',
    status: 'ended',
    image: 'banner-half-anniversary-fionore',
  },
  // #22 - Lilirara Rate Up (May 26 - Jun 2) - ENDED
  {
    id: 'lilirara-2026',
    title: 'Lilirara Rate Up Summon',
    bannerType: 'new',
    featuredPaladins: [
      {
        name: 'Lilirara',
        rarity: 'SSR',
        type: 'Tank',
      },
    ],
    startDate: '2026-05-26T03:00:00Z',
    endDate: '2026-06-02T03:00:00Z',
    description: 'Lilirara Rate Up Summon! New Paladin Rate Up! Lilirara, the Sweet-Toothed Leopard Beastgirl.',
    note: 'Lilirara (SSR Wind Physical Tank). New Paladin will be added to the Standard Banner after the event ends.',
    status: 'ended',
    image: 'banner-lilirara',
  },
  // #21 - Lilith Rate Up (May 19 - May 26) - ENDED
  {
    id: 'lilith-2026',
    title: 'Lilith Rate Up Summon',
    bannerType: 'new',
    featuredPaladins: [
      {
        name: 'Lilith',
        rarity: 'SSR',
        type: 'Attacker',
      },
    ],
    startDate: '2026-05-19T03:00:00Z',
    endDate: '2026-05-26T03:00:00Z',
    description: 'Lilith Rate Up Summon! New Paladin Rate Up! Lilith, the Fanatic Believer of the Demon God Cult.',
    note: 'Lilith (SSR Dark Physical Attacker). New Paladin will be added to the Standard Banner after the event ends.',
    status: 'ended',
    image: 'banner-lilith',
  },
  // #20 - Priscilla Rate Up (May 12 - May 19) - ENDED
  {
    id: 'priscilla-2026',
    title: 'Priscilla Rate Up Summon',
    bannerType: 'new',
    featuredPaladins: [
      {
        name: 'Priscilla',
        rarity: 'SSR',
        type: 'Attacker',
      },
    ],
    startDate: '2026-05-12T03:00:00Z',
    endDate: '2026-05-19T03:00:00Z',
    description: 'Priscilla Rate Up Summon! New Paladin Rate Up! Priscilla, the Orphan Who Commands Dolls.',
    note: 'Priscilla (SSR Mind Magic Attacker). New Paladin will be added to the Standard Banner after the event ends.',
    status: 'ended',
    image: 'banner-priscilla',
  },
  // #19 - Paladin Introduction - Diana, Zilka, Sarka (May 5 - May 19) - ENDED
  {
    id: 'paladin-introduction-diana-2026',
    title: '"Paladin Introduction" Event Summon',
    bannerType: 'new',
    featuredPaladins: [
      {
        name: 'Diana',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Zilka',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Sarka',
        rarity: 'SR',
        type: 'Attacker',
      },
    ],
    startDate: '2026-05-05T03:00:00Z',
    endDate: '2026-05-19T03:00:00Z',
    description: 'Paladin Introduction Event Summon! New Paladin Rate Up! Diana, the Nursing Dual Swordswoman. Zilka, the Dual Swordswoman Who Defies Her Mother and the Head. Sarka, the Dream-Shattering Academy Wrecker.',
    note: 'Diana (SSR Light Physical Attacker), Zilka (SSR Water Physical Attacker), and Sarka (SR Water Physical Attacker). New Paladins will be added to the Standard Banner after the event ends.',
    status: 'ended',
    image: 'banner-paladin-introduction-diana',
  },
  // #18 - Magdalena (Apr 28 - May 5) - ENDED
  {
    id: 'magdalena-2026',
    title: 'Magdalena Rate Up Summon',
    bannerType: 'new',
    featuredPaladins: [
      {
        name: 'Magdalena',
        rarity: 'SSR',
        type: 'Tank',
      },
    ],
    startDate: '2026-04-28T03:00:00Z',
    endDate: '2026-05-05T03:00:00Z',
    description: 'Magdalena Rate Up Summon! New Paladin Rate Up! Magdalena, the Sacred Tree Witch.',
    note: 'Magdalena (SSR Wind Magic Tank). Features a unique Magic Wind Tank with Hit-Based Healing Shield, dual ATK debuff, and Dispel ultimate.',
    status: 'ended',
    image: 'magdalena-2108',
  },
  // #17 - Paladin Introduction - Trish, Lycorys, Katisha (Apr 21 - May 5) - ENDED
  {
    id: 'paladin-introduction-trish-2026',
    title: '"Paladin Introduction" Event Summon',
    bannerType: 'new',
    featuredPaladins: [
      {
        name: 'Trish',
        rarity: 'SSR',
        type: 'Support',
      },
      {
        name: 'Lycorys',
        rarity: 'SSR',
        type: 'Attack',
      },
      {
        name: 'Katisha',
        rarity: 'SR',
        type: 'Attack',
      },
    ],
    startDate: '2026-04-21T03:00:00Z',
    endDate: '2026-05-05T03:00:00Z',
    description: 'Paladin Introduction Event Summon! New Paladin Rate Up! Trish, the Herbalist Who Resembles Someone. Lycorys, the Giggling Alchemist. Katisha, the Stubborn Elite Paladin.',
    note: 'Trish (SSR Mind Physical Support), Lycorys (SSR Dark Physical Attacker), and Katisha (SR Holy Physical Attacker). New Paladins will be added to the Standard Banner after the event ends.',
    status: 'ended',
    image: 'banner-paladin-introduction-trish',
  },
  // #16 - Paladin Introduction - Viatrice (Apr 14 - Apr 21) - ENDED
  {
    id: 'paladin-introduction-viatrice-2026',
    title: '"Paladin Introduction" Event Summon',
    bannerType: 'new',
    featuredPaladins: [
      {
        name: 'Viatrice',
        rarity: 'SSR',
        type: 'Attack',
      },
    ],
    startDate: '2026-04-14T03:00:00Z',
    endDate: '2026-04-21T03:00:00Z',
    description: 'Paladin Introduction Event Summon! New Paladin Rate Up! Viatrice, the Kind-Hearted Courtesan Lingering in This World. An exceptionally voluptuous courtesan who moved from the town of Haza to Elron, her gentle and loving nature made her highly sought-after, until misfortune found its way to her.',
    note: 'Viatrice (SSR Fire Physical Attacker). New Paladin will be added to the Standard Banner after the event ends.',
    status: 'ended',
    image: 'banner-paladin-introduction-viatrice',
  },
  // #15 - Paladin Introduction - Inrine, Henrietti, Vanessa (Apr 7 - Apr 21) - CURRENT
  {
    id: 'paladin-introduction-inrine-2026',
    title: '"Paladin Introduction" Event Summon',
    bannerType: 'new',
    featuredPaladins: [
      {
        name: 'Inrine',
        rarity: 'SSR',
        type: 'Attack',
      },
      {
        name: 'Henrietti',
        rarity: 'SR',
        type: 'Support',
      },
      {
        name: 'Vanessa',
        rarity: 'SR',
        type: 'Attack',
      },
    ],
    startDate: '2026-04-07T03:00:00Z',
    endDate: '2026-04-21T03:00:00Z',
    description: 'Paladin Introduction Event Summon! New Paladin Rate Up! Inrine, the Solitary Swordmaster Knight. Henrietti, the Flawless Woman. Vanessa, the Woman Without Footsteps.',
    note: 'Inrine (SSR Water Physical Attacker), Henrietti (SR Fire Physical Support), and Vanessa (SR Wind Physical Attacker). New Paladins will be added to the Standard Banner after the event ends.',
    status: 'ended',
    image: 'banner-paladin-introduction-inrine',
  },
  // #13 - Villain Halloween (Mar 24 - Apr 7) - ENDED
  {
    id: 'villain-halloween-2026',
    title: '"Villain Halloween" Event Summon',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: '[The Strongest Witch] Shaharl',
        rarity: 'SSR',
        type: 'Support',
      },
      {
        name: '[Seductive Vampire] Soltina',
        rarity: 'SSR',
        type: 'Attack',
      },
      {
        name: '[Slightly Mischievous Devil] Luca',
        rarity: 'SR',
        type: 'Attack',
      },
    ],
    startDate: '2026-03-24T03:00:00Z',
    endDate: '2026-04-07T03:00:00Z',
    description: 'Villain Halloween Event Summon! Limited-Time Paladin Rate Up! Get 50 extra memories for the corresponding Paladin when you summon a featured Paladin.',
    note: 'Halloween themed event featuring witch, vampire, and devil themed characters.',
    status: 'ended',
    image: 'banner-villain-halloween',
  },
  // #12 - Swift Wind Unicorn / Giselle (Mar 31 - Apr 7) - ENDED
  {
    id: 'swift-wind-unicorn-giselle-2026',
    title: '"Swift Wind Unicorn" Event Summon',
    bannerType: 'new',
    featuredPaladins: [
      {
        name: 'Giselle',
        rarity: 'SSR',
        type: 'Attack',
      },
    ],
    startDate: '2026-03-31T03:00:00Z',
    endDate: '2026-04-07T03:00:00Z',
    description: 'Swift Wind Unicorn Event Summon! Rate Up for Giselle, the Beast-Taming Paladin!',
    note: 'Standard unit Giselle rate up banner. A Holy Physical Attacker riding a unicorn born from her own spiritual energy.',
    status: 'ended',
    image: 'banner-swift-wind-unicorn',
  },
  // #11 - Infinite Subjugation Battle - Ruru (Mar 17 - Mar 24) - ENDED
  {
    id: 'infinite-subjugation-battle-ruru-2026',
    title: '"Infinite Subjugation Battle" Event Summon',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: 'Ruru',
        rarity: 'SSR',
        type: 'Support',
      },
    ],
    startDate: '2026-03-17T03:00:00Z',
    endDate: '2026-03-24T03:00:00Z',
    description: 'Infinite Subjugation Battle Event Summon! Limited-Time Paladin Rate Up! Get 50 extra memories for the corresponding Paladin when you summon a featured Paladin.',
    note: 'Infinite Subjugation Battle event featuring Ruru.',
    status: 'ended',
    image: 'banner-infinite-subjugation-ruru',
  },
  // #11 - Smile to the Goddess of Dance (Mar 10 - Mar 24) - ENDED
  {
    id: 'smile-dance-2026',
    title: '"Smile to the Goddess of Dance" Event Summon',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: '[Top Dancer] Messeria',
        rarity: 'SSR',
        type: 'Support',
      },
      {
        name: '[Fruit Basket] Bianca',
        rarity: 'SSR',
        type: 'Attack',
      },
      {
        name: '[How About a Beer?] Stenrina',
        rarity: 'SR',
        type: 'Support',
      },
    ],
    startDate: '2026-03-10T03:00:00Z',
    endDate: '2026-03-24T03:00:00Z',
    description: 'Smile to the Goddess of Dance Event Summon! Limited-Time Paladin Rate Up! Get 50 extra memories for the corresponding Paladin when you summon a featured Paladin.',
    note: 'Harvest festival dance event featuring Messeria, Bianca, and Stenrina.',
    status: 'ended',
    image: 'banner-smile-dance',
  },
  // #9 - Lust & Raguen (Feb 24 - Mar 10) - ENDED
  {
    id: 'lust-raguen-2026',
    title: '"Lust & Raguen" Event Summon',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: 'Lust',
        rarity: 'SSR',
        type: 'Attack',
      },
      {
        name: 'Raguen',
        rarity: 'SSR',
        type: 'Defense',
      },
    ],
    startDate: '2026-02-24T03:00:00Z',
    endDate: '2026-03-10T03:00:00Z',
    description: 'Lust & Raguen Event Summon! Limited-Time Paladin Rate Up! Get 50 extra memories for the corresponding Paladin when you summon a featured Paladin.',
    note: 'Event featuring Lust and Raguen.',
    status: 'ended',
    image: 'banner-lust-raguen',
  },
  // #8 - Bloodstained Blade (Feb 24 - Mar 10) - ENDED
  {
    id: 'bloodstained-blade-2026',
    title: '"Bloodstained Blade" Event Summon',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: 'Setsuka',
        rarity: 'SSR',
        type: 'Attack',
      },
      {
        name: 'Gracie',
        rarity: 'SSR',
        type: 'Support',
      },
      {
        name: 'Lynette',
        rarity: 'SR',
        type: 'Support',
      },
    ],
    startDate: '2026-02-24T03:00:00Z',
    endDate: '2026-03-10T03:00:00Z',
    description: 'Bloodstained Blade Event Summon! Limited-Time Paladin Rate Up! Get 50 extra memories for the corresponding Paladin when you summon a featured Paladin.',
    note: 'Event featuring Setsuka, Gracie, and Lynette.',
    status: 'ended',
    image: 'banner-bloodstained-blade',
  },
  // #11 - Lapis - The Vengeful Dual Swordswoman (Feb 17 - Feb 24) - CURRENT
  {
    id: 'lapis-main7-2026',
    title: 'New Paladin - Rate Up!',
    bannerType: 'new',
    featuredPaladins: [
      {
        name: 'Lapis',
        rarity: 'SSR',
        type: 'Attack',
      },
    ],
    startDate: '2026-02-17T03:00:00Z',
    endDate: '2026-02-24T03:00:00Z',
    description: 'New Paladin Rate Up! Get 50 extra memories for the corresponding Paladin when you summon a featured Paladin.',
    note: 'This Paladin will be added to the "Otherworldly Summon" after the event ends.',
    status: 'ended',
    image: 'banner-lapis',
  },
  // #10 - Valentine's Event (Feb 10 - Feb 24) - CURRENT
  {
    id: 'valentine-event13-2026',
    title: 'Valentine Event Summon',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: '[Innocent Confectioner] Frey',
        rarity: 'SSR',
        type: 'Attack',
      },
      {
        name: '[Chocolate Dragon Knight] Hildis',
        rarity: 'SSR',
        type: 'Defense',
      },
      {
        name: '[Champion of Love and Chocolate] Shaty',
        rarity: 'SR',
        type: 'Attack',
      },
    ],
    startDate: '2026-02-10T03:00:00Z',
    endDate: '2026-02-24T03:00:00Z',
    description: 'Valentine Event Summon! Limited-Time Paladin Rate Up! Get 50 extra memories for the corresponding Paladin when you summon a featured Paladin.',
    note: 'Valentine themed banner featuring chocolate and love themed characters.',
    status: 'ended',
    image: 'banner-valentine',
  },
  // #9 - Tower of Trials - Rosa (Feb 3 - Feb 10) - ENDED
  {
    id: 'tower-of-trials-rosa-2026',
    title: 'Tower of Trials Limited-timed Paladin - Rate Up!',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: 'Rosa',
        rarity: 'SSR',
        type: 'Attack',
      },
    ],
    startDate: '2026-02-03T03:00:00Z',
    endDate: '2026-02-10T03:00:00Z',
    description: 'Tower of Trials Limited-timed Paladin Rate Up! Get 50 extra memories for the corresponding Paladin when you summon a featured Paladin.',
    note: 'This Paladin will be added to the "Tower of Trials Summon" after the event ends.',
    status: 'ended',
    image: 'banner-rosa',
  },
  // #8 - Blade of Judgment (Jan 27 - Feb 10) - ENDED
  {
    id: 'blade-of-judgment-2026',
    title: '"Blade of Judgment" Event Summon',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: 'Lucie',
        rarity: 'SSR',
        type: 'Attack',
      },
      {
        name: 'Rui',
        rarity: 'SR',
        type: 'Attack',
      },
    ],
    startDate: '2026-01-27T03:00:00Z',
    endDate: '2026-02-10T03:00:00Z',
    description: '"Blade of Judgment" Event Summon! Limited-Time Paladin Rate Up! Get 50 extra memories for the corresponding Paladin when you summon a featured Paladin.',
    note: 'New Paladins will be added to the Standard Banner after the event ends.',
    status: 'ended',
    image: 'blade-of-judgment',
  },
  // #7 - Infinite Subjugation Battle - Pastel (Jan 20 - Jan 27) - ENDED
  {
    id: 'infinite-subjugation-battle-pastel-2026',
    title: '"Beat them down with fiery passion" Event Summon',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: 'Pastel',
        rarity: 'SSR',
        type: 'Support',
      },
    ],
    startDate: '2026-01-20T03:00:00Z',
    endDate: '2026-01-27T03:00:00Z',
    description: 'Infinite Subjugation Battle Event Summon! Limited-Time Paladin Rate Up! Get 50 extra memories for the corresponding Paladin when you summon a featured Paladin.',
    note: 'This Paladin will be added to the Standard Banner after the event ends.',
    status: 'ended',
    image: 'infinite-subjugation-pastel',
  },
  // #6 - Octo-Octo Beach Panic Event Summon (Jan 13 - Jan 27) - ENDED
  {
    id: 'octo-octo-beach-panic-2026',
    title: '"Octo-Octo Beach Panic!!" Event Summon',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: '[Seductive High-Cut Swimsuit] Nerys',
        rarity: 'SSR',
        type: 'Attack',
      },
      {
        name: '[Killer☆Bikini] Theresia',
        rarity: 'SSR',
        type: 'Support',
      },
      {
        name: '[Epic Fishing] Meinias',
        rarity: 'SR',
        type: 'Attack',
      },
    ],
    startDate: '2026-01-13T03:00:00Z',
    endDate: '2026-01-27T03:00:00Z',
    description: 'Octo-Octo Beach Panic!! Event Summon! Limited-Time Paladin Rate Up! Get 50 extra memories for the corresponding Paladin when you summon a featured Paladin.',
    note: 'Summer beach banner featuring swimsuit characters.',
    status: 'ended',
    image: 'octo-octo-beach-panic',
  },
  // #5 - Beauty Witch Party People Event Summon (Jan 6 - Jan 13) - CURRENT
  {
    id: 'beauty-witch-party-people-2026',
    title: '"Beauty Witch Party People" Event Summon',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: 'Ophelio',
        rarity: 'SSR',
        type: 'Attack',
      },
    ],
    startDate: '2026-01-06T02:00:00Z',
    endDate: '2026-01-13T02:00:00Z',
    description: '"Beauty Witch Party People" Event Summon! Limited-Time Paladin Rate Up!',
    note: 'Features Ophelio, a Fire Magic Attacker.',
    status: 'current',
    image: 'beauty-witch-party-people',
  },
  // #4 - New Year's Evil Dragons Event Summon (Dec 30 - Jan 13) - CURRENT
  {
    id: 'new-year-evil-dragons-2025',
    title: "New Year's Evil Dragons Event Summon",
    bannerType: 'event',
    featuredPaladins: [
      {
        name: '[Dragon Crusher] Medusa',
        rarity: 'SSR',
        type: 'Attack',
      },
      {
        name: "[New Year's Calligraphy] Pastel",
        rarity: 'SSR',
        type: 'Support',
      },
      {
        name: '[Overflowing Jubako] Lynette',
        rarity: 'SR',
        type: 'Support',
      },
    ],
    startDate: '2025-12-30T03:00:00Z',
    endDate: '2026-01-13T03:00:00Z',
    description: "New Year's Evil Dragons Event Summon! Limited-Time New Year Paladin Rate Up!",
    note: 'New Year limited banner featuring Dragon Crusher Medusa and New Year themed characters.',
    status: 'current',
    image: 'new-year-2025-3',
  },
  // #3 - Offering Cookies for the Holy Night (Dec 16 - Dec 30) - ENDED
  {
    id: 'offering-cookies-holy-night',
    title: 'Offering Cookies for the Holy Night',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: '[Queen of Pies and Cookies] Aphrodia',
        rarity: 'SSR',
        type: 'Attack',
      },
      {
        name: '[Magical Holy Night Festival] Kaguya',
        rarity: 'SSR',
        type: 'Support',
      },
      {
        name: '[Holy Night Succubus] Yu Rima Elca',
        rarity: 'SR',
        type: 'Support',
      },
    ],
    startDate: '2025-12-16T03:00:00Z',
    endDate: '2025-12-30T03:00:00Z',
    description:
      'Offering Cookies for the Holy Night Event Summon! Limited-Time Christmas Paladin Rate Up!',
    note: 'Christmas event banner with limited-time holiday characters.',
    status: 'ended',
    image: 'holy-night-cookies',
  },
  // #2 - Shaty (Dec 9 - Dec 16) - ENDED
  {
    id: 'main-story-chapter-6-shaty',
    title: 'Main Story Chapter 6 Open Pick Up Summon',
    bannerType: 'new', // 'event' | 'new' | 'rerun'
    featuredPaladins: [
      {
        name: 'Shaty',
        rarity: 'SSR',
        type: 'Attack',
      },
    ],
    startDate: '2025-12-09T03:00:00Z',
    endDate: '2025-12-16T03:00:00Z',
    description: 'Main Story Chapter 6 Open Pick Up Summon! New Paladin Rate Up!',
    note: 'The featured Paladin will be added to the normal banner after the event in a later maintenance.',
    status: 'ended',
    image: 'shaty-chapter-6',
  },
  // #1 - Vern Founding Festival (Dec 4 - Dec 18) - CURRENT
  {
    id: 'vern-founding-festival',
    title: 'Vern Founding Festival Event Summon',
    bannerType: 'event', // 'event' | 'new' | 'rerun'
    featuredPaladins: [
      {
        name: '[Festival Empress] Shamshel',
        rarity: 'SSR',
        type: 'Attack',
      },
      {
        name: '[Festival Attire] Estiriel',
        rarity: 'SSR',
        type: 'Support',
      },
    ],
    startDate: '2025-12-04T00:00:00Z',
    endDate: '2025-12-18T03:00:00Z',
    description: 'Vern Founding Festival Event Summon! Limited-Time Paladin Rate Up!',
    note: 'First banner when the game released in Ero Lab!',
    status: 'current',
    image: 'vern-founding-festival',
  },
];

/**
 * Seasonal Characters Data
 * Characters available for a 3-month season period
 */
export const seasonalCharactersData = [
  {
    id: 'battle-pass-season-5',
    name: 'Battle Pass Season 5',
    // From the v1.0.31 battle_pass table (600005: 2026/12/01 to 2027/03/02)
    startDate: '2026-12-01T03:00:00Z',
    endDate: '2027-03-02T03:00:00Z',
    characters: [
      {
        name: '[Maid Erotic Enchanter] Ilugio',
        rarity: 'SSR',
        type: 'Attack',
        image: 'banner-battle-pass-season-5',
      },
    ],
    status: 'current',
  },
  {
    id: 'battle-pass-season-4',
    name: 'Battle Pass Season 4',
    startDate: '2026-09-01T04:00:00Z',
    endDate: '2026-12-01T03:00:00Z',
    characters: [
      {
        name: '[School Buruma] Black Knight',
        rarity: 'SSR',
        type: 'Attack',
        image: 'banner-battle-pass-season-4',
      },
    ],
    status: 'current',
  },
  {
    id: 'battle-season',
    name: 'Battle Season',
    startDate: '2026-02-24T03:00:00Z',
    endDate: '2026-06-02T03:00:00Z',
    characters: [
      {
        name: '[Samurai Cowgirl] Setsuka',
        rarity: 'SSR',
        type: 'Attack',
        image: 'banner-battle-season-setsuka',
      },
    ],
    status: 'current',
  },
  {
    id: 'season-1',
    name: 'Season 1',
    startDate: '2025-12-04T00:00:00Z',
    endDate: '2026-03-03T03:00:00Z',
    characters: [
      {
        name: '[Mischievous Mermaid Princess] Lorelia',
        rarity: 'SSR',
        type: 'Attack',
        image: 'season-1-lorelia',
      },
    ],
    status: 'ended',
  },
];

/**
 * Compute banner status from dates relative to now (UTC).
 * - 'upcoming' if start date is in the future
 * - 'current' if now is between start and end date
 * - 'ended' if end date has passed
 */
function computeStatus(banner) {
  const now = Date.now();
  const start = new Date(banner.startDate).getTime();
  const end = new Date(banner.endDate).getTime();
  if (now < start) return 'upcoming';
  if (now >= start && now <= end) return 'current';
  return 'ended';
}

// Overwrite hardcoded status with date-derived status for every banner
bannerTimelineData.forEach(banner => {
  banner.status = computeStatus(banner);
});
// Also apply to seasonal characters
seasonalCharactersData.forEach(season => {
  season.status = computeStatus(season);
});

/**
 * Guild Battle pickup summons, tracked separately from the main timeline.
 */
export const guildBattleData = [
  // Competitive Battle MAGIC pick up (Dec 1 - Dec 15) - CURRENT
  {
    id: 'competitive-battle-magic-2026-12',
    title: 'Competitive Battle・MAGIC Pick Up Summon',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: '[Magical Princess] Luceria',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: '[Pious Cleric] Ishtovia',
        rarity: 'SSR',
        type: 'Support',
      },
      {
        name: 'Frey',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Stenlina',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Sirius',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Irina',
        rarity: 'SR',
        type: 'Support',
      },
      {
        name: 'Athena',
        rarity: 'SR',
        type: 'Tank',
      },
      {
        name: 'Venus',
        rarity: 'SR',
        type: 'Support',
      },
      {
        name: 'Ishtovia',
        rarity: 'SR',
        type: 'Attacker',
      },
      {
        name: 'Gracie',
        rarity: 'SR',
        type: 'Tank',
      },
    ],
    startDate: '2026-12-01T03:00:00Z',
    endDate: '2026-12-15T03:00:00Z',
    description:
      'Competitive Battle MAGIC support summon! Rate up for Light-attribute paladins Luceria, Ishtovia, Frey, Stenlina and Sirius at SSR, plus Irina, Athena, Venus, Ishtovia and Gracie at SR, ahead of the MAGIC Competitive Battle. Guaranteed SR Paladin when performing a 10-pull.',
    note: 'Attribute pickup summon for the Competitive Battle MAGIC season, boosting the counter element (Light). Two-week run: end time from game data (2026/12/15 03:00 UTC); start from the rotation switch on Dec 1.',
    status: 'current',
    image: 'banner-competitive-battle-magic-dec',
  },
  // Competitive Battle WIND pick up (Nov 17 - Dec 1) - ENDED
  {
    id: 'competitive-battle-wind-2026-11',
    title: 'Competitive Battle・WIND Pick Up Summon',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: 'Artia',
        rarity: 'SSR',
        type: 'Tank',
      },
      {
        name: 'Gemini',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Hildis',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Nora',
        rarity: 'SSR',
        type: 'Tank',
      },
      {
        name: 'Setsuka',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Gladys',
        rarity: 'SR',
        type: 'Attacker',
      },
      {
        name: 'Paia',
        rarity: 'SR',
        type: 'Support',
      },
      {
        name: 'Azura',
        rarity: 'SR',
        type: 'Tank',
      },
      {
        name: 'Rui',
        rarity: 'SR',
        type: 'Attacker',
      },
      {
        name: 'Henrietti',
        rarity: 'SR',
        type: 'Support',
      },
    ],
    startDate: '2026-11-17T03:00:00Z',
    endDate: '2026-12-01T03:00:00Z',
    description:
      'Competitive Battle WIND support summon! Rate up for Fire-attribute paladins Artia, Gemini, Hildis, Nora and Setsuka at SSR, plus Gladys, Paia, Azura, Rui and Henrietti at SR, ahead of the WIND Competitive Battle. Guaranteed SR Paladin when performing a 10-pull.',
    note: 'Attribute pickup summon for the Competitive Battle WIND season (23rd), boosting the counter element (Fire). Two-week run aligned with the season (2026/11/17 to 2026/12/01 03:00 UTC in game data); start from the rotation switch on Nov 17 when the WATER pickup ended.',
    status: 'ended',
    image: 'banner-competitive-battle-wind-nov',
  },
  // Competitive Battle WATER pick up (Nov 3 - Nov 17) - ENDED
  {
    id: 'competitive-battle-water-2026-11',
    title: 'Competitive Battle・WATER Pick Up Summon',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: '[Hypnotic Dancer] Messeria',
        rarity: 'SSR',
        type: 'Support',
      },
      {
        name: 'Estiriel',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Luca',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Meinias',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Hisara',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Shaty',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Lucie',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Magdalena',
        rarity: 'SSR',
        type: 'Tank',
      },
      {
        name: 'Nerys',
        rarity: 'SR',
        type: 'Attacker',
      },
      {
        name: 'Messeria',
        rarity: 'SR',
        type: 'Support',
      },
      {
        name: 'Artemis',
        rarity: 'SR',
        type: 'Attacker',
      },
      {
        name: 'Celestia',
        rarity: 'SR',
        type: 'Support',
      },
    ],
    startDate: '2026-11-03T04:00:00Z',
    endDate: '2026-11-17T03:00:00Z',
    description:
      'Competitive Battle WATER support summon! Rate up for Wind-attribute paladins ahead of the WATER Competitive Battle: Hypnotic Dancer Messeria, Estiriel, Luca, Meinias, Hisara, Shaty, Lucie and Magdalena at SSR, plus Nerys, Messeria, Artemis and Celestia at SR. Guaranteed SR Paladin when performing a 10-pull.',
    note: 'Attribute pickup summon for the Competitive Battle WATER season, boosting the counter element (Wind), like MIND boosted Dark and FIRE boosted Water. Two-week run: end time from game data (2026/11/17 03:00 UTC); start from the rotation switch on Nov 3 when the MIND pickup ended. This season\'s 804x434 art shipped in the activity-banner-2047 bundle (Summon_keigeki_22), unlike the FIRE season whose keigeki art existed in no cached bundle. Both Messeria versions are rate up: the Hypnotic Dancer SSR variant (2044) and the base SR (2021).',
    status: 'current',
    image: 'banner-competitive-battle-water-nov',
  },
  // Competitive Battle MIND pick up (Oct 20 - Nov 3) - CURRENT
  {
    id: 'competitive-battle-mind-2026-10',
    title: 'Competitive Battle・MIND Pick Up Summon',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: '[The Noble Succubus Empress] Shamshel',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Soltina',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'The Dark Knight',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Yu Lima Elka',
        rarity: 'SSR',
        type: 'Tank',
      },
      {
        name: 'Yaksha',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Emelaria',
        rarity: 'SR',
        type: 'Attacker',
      },
      {
        name: 'Zoe',
        rarity: 'SR',
        type: 'Tank',
      },
      {
        name: 'Medusa',
        rarity: 'SR',
        type: 'Attacker',
      },
    ],
    startDate: '2026-10-20T04:00:00Z',
    endDate: '2026-11-03T03:00:00Z',
    description:
      'Competitive Battle MIND support summon! Rate up for Dark-attribute paladins Shamshel, Soltina, The Dark Knight, Yu Lima Elka, Yaksha, Emelaria, Zoe and Medusa ahead of the MIND Competitive Battle. Guaranteed SR Paladin when performing a 10-pull.',
    note: 'Attribute pickup summon for the Competitive Battle MIND season, boosting the counter element (Dark) like FIRE boosted Water. Two-week run: end time from game data (2026/11/03 03:00 UTC); start from the rotation switch on Oct 20 when the FIRE pickup ended. Soltina, The Dark Knight and Yu Lima Elka are older paladins without EN wiki pages.',
    status: 'current',
    image: 'banner-competitive-battle-mind-pickup',
  },
  // Competitive Battle FIRE pick up (Oct 6 - Oct 20) - CURRENT
  {
    id: 'competitive-battle-fire-2026-10',
    title: 'Competitive Battle・FIRE Pick Up Summon',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: 'Marina',
        rarity: 'SSR',
        type: 'Support',
      },
      {
        name: 'Natasha',
        rarity: 'SSR',
        type: 'Tank',
      },
      {
        name: 'Lapis',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Inrine',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Nina',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Constantia',
        rarity: 'SR',
        type: 'Support',
      },
      {
        name: 'Farneria',
        rarity: 'SR',
        type: 'Attacker',
      },
      {
        name: 'Veronica',
        rarity: 'SR',
        type: 'Support',
      },
    ],
    startDate: '2026-10-06T04:00:00Z',
    endDate: '2026-10-20T04:00:00Z',
    description:
      'Competitive Battle FIRE support summon! Rate up for Water-attribute paladins Marina, Natasha, Lapis, Inrine, Nina, Constantia, Farneria and Veronica ahead of the FIRE Competitive Battle. Guaranteed SR Paladin when performing a 10-pull.',
    note: 'Attribute pickup summon for the Competitive Battle FIRE season, boosting the counter element (Water) like MAGIC boosted Light. Two-week run: end time from game data (2026/10/20 04:00 UTC); start from the rotation switch on Oct 6 when the MAGIC pickup ended.',
    status: 'current',
    image: 'banner-competitive-battle-fire',
  },
  // Competitive Battle MAGIC pick up (Sep 22 - Oct 6) - ENDED
  {
    id: 'competitive-battle-magic-2026-09',
    title: 'Competitive Battle・MAGIC Pick Up Summon',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: '[Magical Princess] Luceria',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: '[Pious Cleric] Ishtovia',
        rarity: 'SSR',
        type: 'Support',
      },
      {
        name: 'Frey',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Stenlina',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Sirius',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Irina',
        rarity: 'SR',
        type: 'Support',
      },
    ],
    startDate: '2026-09-22T04:00:00Z',
    endDate: '2026-10-06T04:00:00Z',
    description:
      'Competitive Battle MAGIC support summon! Rate up for Light-attribute paladins Luceria, Ishtovia, Frey, Stenlina, Sirius and Irina ahead of the MAGIC Competitive Battle. Guaranteed SR Paladin when performing a 10-pull.',
    note: 'Attribute pickup summon for the Competitive Battle MAGIC season. Two-week run: end time from game data (2026/10/06 04:00 UTC).',
    status: 'current',
    image: 'banner-competitive-battle-magic',
  },
  // Competitive Battle HOLY pick up (Sep 15 - Sep 22) - ENDED
  {
    id: 'competitive-battle-holy-2026-09',
    title: 'Competitive Battle・HOLY Pick Up Summon',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: '[Golem Summoner] Nerys',
        rarity: 'SSR',
        type: 'Support',
      },
      {
        name: '[Mage of Bastinton] Sobrina',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Theresia',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Bianca',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Sobrina',
        rarity: 'SSR',
        type: 'Support',
      },
      {
        name: 'Liesel',
        rarity: 'SSR',
        type: 'Support',
      },
    ],
    startDate: '2026-09-15T04:00:00Z',
    endDate: '2026-09-22T04:00:00Z',
    description:
      'Competitive Battle HOLY support summon! Rate up for Mind-attribute paladins Nerys, Sobrina (Mage of Bastinton), Theresia, Bianca, Sobrina and Liesel ahead of the HOLY Competitive Battle. Guaranteed SR Paladin when performing a 10-pull.',
    note: 'Attribute pickup summon for the Competitive Battle HOLY season. End time from game data (2026/09/22 04:00 UTC).',
    status: 'current',
    image: 'banner-competitive-battle-holy',
  },
  // Competitive Battle WATER pick up (Sep 1 - Sep 8) - ENDED
  {
    id: 'competitive-battle-water-2026-09',
    title: 'Competitive Battle・WATER Pick Up Summon',
    bannerType: 'event',
    featuredPaladins: [
      {
        name: '[Hypnotic Dancer] Messeria',
        rarity: 'SSR',
        type: 'Support',
      },
      {
        name: 'Estiriel',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Luca',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Meinias',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Hisara',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Shaty',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Lucie',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Magdalena',
        rarity: 'SSR',
        type: 'Tank',
      },
      {
        name: 'Nerys',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Messeria',
        rarity: 'SSR',
        type: 'Support',
      },
      {
        name: 'Artemis',
        rarity: 'SSR',
        type: 'Attacker',
      },
      {
        name: 'Celestia',
        rarity: 'SSR',
        type: 'Support',
      },
    ],
    startDate: '2026-09-01T04:00:00Z',
    endDate: '2026-09-08T04:00:00Z',
    description:
      'Competitive Battle WATER support summon! Rate up for Water-attribute paladins for the WATER Competitive Battle.',
    note: 'Attribute pickup summon for the Competitive Battle WATER season. End time from game data (2026/09/08 04:00 UTC).',
    status: 'ended',
    image: 'banner-competitive-battle-water',
  },
];


guildBattleData.forEach(banner => {
  banner.status = computeStatus(banner);
});

/**
 * Get all banners sorted by start date (newest first)
 */
export function getAllBanners() {
  return bannerTimelineData.sort((a, b) => new Date(b.startDate) - new Date(a.startDate));
}

/**
 * Get banner by ID
 */
export function getBannerById(id) {
  return bannerTimelineData.find(banner => banner.id === id);
}

/**
 * Get current banners
 */
export function getCurrentBanners() {
  return bannerTimelineData.filter(banner => banner.status === 'current');
}

/**
 * Get upcoming banners
 */
export function getUpcomingBanners() {
  return bannerTimelineData.filter(banner => banner.status === 'upcoming');
}

/**
 * Get ended banners
 */
export function getEndedBanners() {
  return bannerTimelineData.filter(banner => banner.status === 'ended');
}
