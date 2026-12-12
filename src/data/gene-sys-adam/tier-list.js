// Gene-Sys: Adam tier list: kit-based placements, SSR only (updated
// 2026-10-08: the SR tab was dropped so the page rates the premium roster
// only, an element view was added for pursuit-based team building, and
// Fujiwara Arisa was rated now that her art shipped). Two views over the
// same SSR roster: by job (combat style) and by element (pursuit teams).
// Placements are editorial, grounded in each character's skill data in
// characters.js (multipliers, cooldowns, EN costs, buff values). No community
// consensus exists yet, dupes and star upgrades are not factored.
// Rarities come from the gacha tables, not guesswork: joining DrawSingleData
// buckets to DrawMachineChanceTitleData makes group 3 = SR (cr031-cr041 plus
// quest-only Theodore on the same qualification tier) and group 4+ = SSR
// (cr043 and up; Amber and Rachel also appear in an explicit Pick UP SSR
// bucket). SR placements are still kept below: the early-game callout reads
// their rarity badges, and the assessments survive if SRs ever return to the
// page. They simply do not render in the SSR-only list.
// NEW SSR CHARACTERS MUST BE ADDED TO GSA_TIER_PLACEMENTS or they land in C with
// a console warning in dev.

import { gsaCharacters } from './characters.js';
import { GSA_ELEMENT_MATCHUPS, GSA_PURSUIT_CHAINS } from './elements.js';

// Full display names: when two roster units share a name (Belle SR and
// Clumsy Cowgirl Belle SSR), the title is appended so tier cards, combo
// tiles and version cards never show a bare ambiguous name.
const _rosterNameCount = {};
for (const c of gsaCharacters) _rosterNameCount[c.name] = (_rosterNameCount[c.name] || 0) + 1;

export function gsaFullDisplayName(c) {
  if (!c) return '';
  return c.title && (_rosterNameCount[c.name] || 0) > 1 ? `${c.name} (${c.title})` : c.name;
}

// Same tier ladder colors as the majo list so tiers read the same site-wide.
// SSS is the "broken" tier; it only renders while at least one unit is
// placed there (currently Jessica).
export const GSA_TIERS = [
  { tier: 'SSS', color: '#f87171' },
  { tier: 'SS', color: '#f2c14e' },
  { tier: 'S', color: '#dbb06e' },
  { tier: 'A', color: '#a89bd1' },
  { tier: 'B', color: '#6d93bd' },
  { tier: 'C', color: '#736f85' },
];

const R2 = 'https://k2b1c5ab57ed98e51.gachawiki.info/gene-sys-adam';

// The game's own rarity badges (Icon_SR / Icon_SSR from the gacha UI bundles).
// No Icon_R has shipped in any pulled bundle yet; R falls back to a text chip.
// When an R badge lands on device, extract it, upload, and add it here.
export const GSA_RARITY_BADGES = {
  SR: `${R2}/Icon_SR.webp`,
  SSR: `${R2}/Icon_SSR.webp`,
};

export function gsaRarityBadge(rarity) {
  return GSA_RARITY_BADGES[rarity] || null;
}

// Tier notes, Horizon Walker style: an optional per-character callout shown
// as a badge on the tier card. type: 'info' or 'warning'; variant marks a
// best-in-class attribute (colors the badge gold and pins a shortTitle chip
// on the card). Keep these for verdicts worth a second glance, not everyone.
export const GSA_TIER_NOTES = {
  // Tier notes: type 'info' or 'warning'; optional variant 'carry' or
  // 'tank' (gold badge + shortTitle chip, shortTitle only renders when
  // variant is set). Entries in game roster order; empty slots below are
  // the SSR units without a note yet: remove the // after filling in.
  // No apostrophes (single-quoted strings), no em dashes.
  'ruo-lan': {
    type: 'info',
    title: 'Best Earth buffer.',
    text: 'Best buffer for Earth team: Earth ATK Up 20%, shields and damage triggers for Earth allies. There is no good Earth DPS yet.',
  },
  'amber': {
    type: 'warning',
    title: 'Tank, no status.',
    text: 'We can easily max her out and she is very good for an early account, though she does not bring much more than the other tank characters. She is just a tanky character.',
  },
  'kurosawa-shion': {
    type: 'info',
    title: 'The battery of the game.',
    text: 'She helps your EN recover so you can activate your skills and ultimate faster. She would be good with a Dark team.',
  },
  'charlotte': {
    type: 'warning',
    title: 'Quite tanky, but she still does not bring much to the team.',
    text: 'Do not worry too much about her: any other tank character can do the same job. She just does not have anything that makes her stand out, maybe the Judgment status.',
  },
  'rachel': {
    type: 'info',
    title: 'Backline killer.',
    text: 'She is good at killing backline DPS. Her damage is mid, though it is good enough if you have her maxed.',
  },
  'amelie': {
    type: 'info',
    title: 'SS with a full Wind team.',
    text: 'She is S, but she can be SS if you have a full Wind team. Her buffs and crit rate are good.',
  },
  'sugimoto-arina': {
    type: 'info',
    title: 'The only good healer.',
    text: 'We do not have a good healer in the game yet. Better ones will come later and she will matter less then, but for now she is the only good option.',
  },
  'lin-lin': {
    type: 'info',
    variant: 'carry',
    shortTitle: 'DPS and status fire.',
    title: 'Good at hitting backline targets.',
    text: 'Her ultimate and skills hit the targets with the lowest health, which usually means the DPS. She is good at PVP but her damage is a bit weak, and the good thing is she can apply the Fire status.',
  },
  'ruby': {
    type: 'info',
    variant: 'carry',
    shortTitle: 'Best single target for Wind.',
    title: 'Very strong single target.',
    text: 'Every skill she has hits one target: her ultimate is three hits of 300% under an Awakening state with Electrocute Hit Rate Up 30%, and her Talent Skill is three hits of 93% that lands Electrocute S. She also keeps Electrocute up so Qing Yin and Li Mu can chain Overload pursuits. On top of that she is the cheapest SSR to actually max: duplicates from a Mission and her Exclusive Weapon is obtainable.',
  },
  'liz': {
    type: 'warning',
    title: 'Only her ultimate makes her stand out, and her numbers are too low.',
    text: 'No pursuit role, no team buff, no status. She is just a tanky character.',
  },
  'danxin': {
    type: 'info',
    title: 'Hard to get, but quite tanky.',
    text: 'If you manage to get her and fully max her out, which would take months, she is alright but not totally broken. Her shield is broken though.',
  },
  'ojima-erina': {
    type: 'info',
    title: 'Built for PVP.',
    text: 'Her kit is built around EN, which matters a lot in PVP: she would be SSS in PVP. Her damage is middling.',
  },
  'shiraishi-ai': {
    type: 'info',
    title: 'Can be SSS.',
    text: 'She can be SSS to be honest: her Support Type targeting is quite strong and she deals very good damage. She is just missing a status effect.',
  },
  'andou-kana': {
    type: 'info',
    variant: 'carry',
    shortTitle: 'Freeze Initiator',
    title: 'Core character for the Ice Break pursuit chain.',
    text: 'She is P2W: you need to spend money to get her, but she is quite busted for Ice teams and her AoE ultimate is very strong.',
  },
  'komachi-sayaka': {
    type: 'info',
    variant: 'carry',
    shortTitle: 'Ice Break Finisher',
    title: 'The Ice Break Finisher.',
    text: 'She is one of the best damage dealers in the game right now, especially for Ice teams. She can finish the Ice Break pursuit and her ultimate is very strong, and with Andou Kana she is totally busted.',
  },
  'hijikata-chizuru': {
    type: 'info',
    variant: 'tank',
    shortTitle: 'The Best Tank',
    title: 'The best tank.',
    text: 'She is one of the best tanks in the game right now, especially for Earth teams. She can activate the Petrify Earth status and her passive is good too.',
  },
  'fujiwara-arisa': {
    type: 'info',
    title: 'F2P friendly single target damage dealer, but takes time to fully max out.',
    text: 'You can get her from the event page which is always available. Her ultimate is very strong single target damage, though it takes time to fully max her out.',
  },
  'elena': {
    type: 'info',
    title: 'Strong Fire cleave.',
    text: 'Her Awakening ultimate hits every target eighteen times and her talent keeps Burn M up, so she clears map waves and pairs with Arisa for Fire teams. Single-target bosses still prefer the specialists.',
  },
  'victoria': {
    type: 'info',
    title: 'Main pick for crit damage builds.',
    text: 'Her auto skill grants Crit DMG Up 40% to the two highest ATK allies, and she pairs with Awana: the crit buff feeds the Dark core while her Petrify locks priority targets. Farmable from the War and Music event, so maxing her costs patience, not pulls.',
  },
  'jessica': {
    type: 'info',
    title: 'The best support.',
    text: 'Party-wide shields on a short cooldown, continuous healing and a cleansing Ultimate: she fits every team.',
  },
  'belle-clumsy-cowgirl': {
    type: 'warning',
    title: 'Damage feels weak.',
    text: 'Her damage is just weak. She is good for Earth and AoE damage, but she feels weak and you never use her skills in maps.',
  },
  'awana': {
    type: 'info',
    title: 'Must have for Dark teams.',
    text: 'Free SSR from her Investigation stage with a debuff on every skill, and one of only two Ebon appliers with Yulia: she is the core of every Dark roster and the easiest SSR to max. The Dark pursuit chain has no Finisher yet: the day one ships she is already on the field.',
  },
  // 'chloe': { type: 'info', variant: '', shortTitle: '', title: '', text: '' },
  // 'milena': { type: 'info', variant: '', shortTitle: '', title: '', text: '' },
  // 'annabelle': { type: 'info', variant: '', shortTitle: '', title: '', text: '' },
  // 'ogino-rui': { type: 'info', variant: '', shortTitle: '', title: '', text: '' },
  // 'li-mu': { type: 'info', variant: '', shortTitle: '', title: '', text: '' },
  // 'bernardo': { type: 'info', variant: '', shortTitle: '', title: '', text: '' },
};

// element-neutral job icons (JobData.jobicon base with element 0)
export const GSA_JOB_SECTIONS = [
  {
    job: 'Guardian',
    zh: '防護',
    icon: `${R2}/guard_0.webp`,
    note: 'Guardians have been underperforming the other combat styles in this game. Enemies do not reliably aim their skills and ultimates at the front line: they sometimes target the back line directly, or cast AoE ultimates that hit the whole party, and no amount of tanking absorbs that. On top of that, most Guardian kits are self-only shields with little party value. The exceptions prove the rule: Hijikata Chizuru and Charlotte rank on team-wide buffs and chain initiation, not on being hard to kill.',
    noteZh: '在這款遊戲中，防護整體表現不如其他職業。敵人的技能與奧義並不會穩定瞄準前排：有時直接攻擊後排，有時施放全體奧義，再硬的坦也吸不到這些傷害。此外，多數防護角色的技能組只有自體護盾，對隊伍貢獻有限。例外正好說明規則：土方千鶴與夏洛特靠的是全隊增益與追擊啟動，而不是單純耐打。',
  },
  { job: 'Striker', zh: '突擊', icon: `${R2}/fighters_0.webp` },
  { job: 'Sniper', zh: '狙擊', icon: `${R2}/archer_0.webp` },
  { job: 'Support', zh: '支援', icon: `${R2}/priest_0.webp` },
  { job: 'Breaker', zh: '破壞', icon: `${R2}/master_0.webp` },
];

// Element view sections in element id order, each carrying its status-to-
// pursuit chain so the section header can show what the element's pursuit
// team is built around.
export const GSA_ELEMENT_SECTIONS = Object.entries(GSA_ELEMENT_MATCHUPS)
  .sort((a, b) => a[1].id - b[1].id)
  .map(([name, m]) => ({
    element: name,
    zh: m.zh,
    icon: m.icon,
    chain: GSA_PURSUIT_CHAINS[name],
  }));

// Recommended pairs (user-curated): same box structure as the beginner
// note, rendered directly below it on the tier list.
export const GSA_PAIRS_NOTE = {
  title: 'Recommended pairs',
  intro: 'Units built to work together: pick the pair first, then fill the rest of the team around it.',
  pairs: [
    {
      name: 'Ice Break pair',
      members: ['andou-kana', 'komachi-sayaka'],
      note: 'Kana supplies the Freeze, Sayaka turns every Frozen target into Ice Break pursuit damage.',
    },
    {
      name: 'Earth core',
      members: ['belle-clumsy-cowgirl', 'hijikata-chizuru', 'ruo-lan'],
      note: 'Chizuru tanks and applies Petrify, Ruo Lan buffs Earth ATK, and Belle Cowgirl shatters statused targets.',
    },
    {
      name: 'Wind crit core',
      members: ['li-mu', 'amelie'],
      note: 'Li Mu and Amelie for crit damage and crit team buffs.',
    },
    {
      name: 'Single-target pair',
      members: ['awana', 'ruby'],
      note: 'Awana and Ruby are the strongest single-target damage dealers, each in her own element: Awana covers Dark and Ruby covers Wind. Pick whichever the matchup calls for.',
    },
    {
      name: 'Universal fits',
      members: ['jessica', 'kurosawa-shion'],
      note: 'Jessica and Kurosawa Shion work in the majority of teams, but the game can introduce much better fits for other element types later on.',
      universal: true,
    },
  ],
};

// Recommended characters (user-curated, added 2026-11-10): build-around
// picks beyond the tier rows, rendered as its own box under the Recommended
// pairs section. name = the role the pick fills; note = why, user voice.
// No apostrophes (single-quoted strings), no em dashes.
export const GSA_RECOMMENDED_NOTE = {
  title: 'Recommended characters',
  intro: 'Build-around picks beyond the tier rows: the buffers and enablers that make every team work.',
  picks: [
    {
      name: 'Crit damage buffer',
      slug: 'victoria',
      note: 'Crit DMG Up 40% for the two highest ATK allies on her auto skill. Pairs with Awana in Dark teams.',
    },
    {
      name: 'Electrocute applier',
      slug: 'li-mu',
      note: 'Her auto skill keeps Electrocute M up and her Ultimate raises Electrocute hit rate, feeding Overload pursuits next to Ruby.',
    },
    {
      name: 'EN battery',
      slug: 'kurosawa-shion',
      note: 'Party EN recovery so skills and Ultimates cycle faster. Fits every team.',
    },
  ],
};

export const GSA_TIER_UPDATED = 'November 10, 2026';

// Early-game callout rendered above the views. The tiers rate end-state
// power; this box explains why low placements still carry your account early.
export const GSA_BEGINNER_NOTE = {
  title: 'Early-game priorities',
  intro: 'Tiers rate late-game power, but progression runs on duplicates: Class Up is tied to duplicate count, and a character cannot Class Up past the duplicates she owns. SR units are far easier to draw and duplicate, which makes them the cheapest units to Class Up and max, so invested SRs power your early progression.',
  picks: [
    { slug: 'theodore', note: 'Exclusive Weapon obtainable, quick SR duplicates' },
    { slug: 'adele', note: 'Exclusive Weapon obtainable, quick SR duplicates' },
    { slug: 'belle', note: 'Exclusive Weapon obtainable, quick SR duplicates' },
    { slug: 'ruby', note: 'SSR: duplicates from a Mission, Exclusive Weapon obtainable' },
  ],
  lastSlot: {
    name: 'Last slot',
    note: 'Your SSR with the most duplicates, or an SR with good duplicates from Missions. Prioritize a damage dealer.',
  },
};

// Pursuit system callout rendered right after the early-game box. Copy is
// grounded in the game's own combat tips (the EN localization of the
// "what is Pursuit" tip plus the per-element initiator and finisher
// descriptions); the chain table itself comes from elements.js.
export const GSA_PURSUIT_NOTE = {
  title: 'The Pursuit system',
  intro: 'Past the early game, combat is built around Pursuits: additional damage that triggers when a skill carrying a Pursuit effect hits an enemy suffering the matching status. Every element owns exactly one pair, listed below. The status half comes from Initiator skills: Freeze, Petrify and their siblings disable the target and interrupt Casting while they hold. The pursuit half is the "trigger an Ice Break M Pursuit" line on a skill: land that skill on a Frozen target and additional damage follows. Pursuits are graded S, M and L, and the higher the grade the harder they hit. The status is consumed when the pursuit triggers, so the working core is one Initiator keeping the status up while the rest of the team triggers their Pursuits into it.',
  chainsIntro: 'Status, the pursuit it triggers, and what the pursuit does when it triggers:',
  footnote: 'This chain is why the element view below exists: pick the element your Initiator and your Finishers share, keep the +30% / -30% element advantage in mind, and build the team around the chain.',
};

// slug -> { tier, rarity, reason }
export const GSA_TIER_PLACEMENTS = {
  'aira': { tier: 'A', rarity: 'SR', reason: 'Solid Light Sniper with a Judgment passive stun combo and a defensive ultimate. Mid multipliers keep her out of the top ranks, nothing to fault otherwise.' },
  'denice': { tier: 'B', rarity: 'SR', reason: 'A fifteen-hit Ultimate sounds fun until you see Random targeting. The Petrify synergy on her Talent Skill is real, the base multipliers are not.' },
  'vera': { tier: 'A', rarity: 'SR', reason: 'Textbook Guardian: a two-hit 400% Stun on her Talent Skill, Regeneration on her Auto Skill, Block Up 30% on the Ultimate and passive HP recovery. Dependable, if unexciting next to Hijikata Chizuru.' },
  'mudia': { tier: 'A', rarity: 'SR', reason: 'A Guardian with HP recovery: restores HP on her Talent Skill, on basic attack hits and on every Ultimate strike, inflicts Bleed on her Auto Skill, and grants herself Max HP Up. Hard to kill, moderate damage.' },
  'yulia': { tier: 'S', rarity: 'SR', reason: 'Heavy single-target Dark damage: a 615% single-target Ultimate with a Dark Res Down follow-up, Light ATK Down against Light Type enemies, and Evasion Up for survivability.' },
  'lin-lan': { tier: 'S', rarity: 'SR', reason: 'The Guardian partner: 1785% Shields on a 10s cooldown, an Auto Skill that lowers Basic Attack damage taken by 35%, and a 3700% Ultimate Shield. Rating assumes you run a Guardian, which you should.' },
  'takajou-ranka': { tier: 'S', rarity: 'SR', reason: 'A Guardian that deals damage: an Auto Skill that restores 466% HP to self, a five-hit forward-area Ultimate and Silence utility. Lets you keep the Guardian slot without giving up damage.' },
  'katya': { tier: 'A', rarity: 'SR', reason: 'Freeze support: multi-hit forward-area attacks that trigger Ice Break Pursuits on Frozen targets, plus ACC Down and Water ATK Up self-buffs. Wants Freeze Initiators.' },
  'thalia': { tier: 'S', rarity: 'SR', reason: 'Built for bosses: everything she has targets the highest ATK enemy, her Auto Skill inflicts Basic Damage Down 20% on them, a passive grants her Basic Damage Up 40%, and the Ultimate adds Knockdown.' },
  'belle': { tier: 'B', rarity: 'SR', reason: 'A healer whose numbers lose to Jessica and Sugimoto Arina at every line. The Evasion Up quirks do not save the slot. Early on she is a real pick: her Exclusive Weapon is obtainable and SR duplicates let you fully max her while your SSRs are still raising their Class.' },
  'adele': { tier: 'S', rarity: 'SR', reason: 'Best SR damage dealer: a 660% Ultimate, a self Attack Up 20% and ACC Up Auto Skill, plus Burn and Wind ATK Down utility. Strong enough that duplicates are a bonus, not a requirement. Early-game cornerstone: SR duplicates Class Up fast and her Exclusive Weapon is obtainable.' },
  'theodore': { tier: 'B', rarity: 'SR', reason: 'The protagonist starter: functional Fire Res Down and a serviceable eight-hit Ultimate, but every limited unit outclasses him. He is free, be kind. Early on he is a core pick anyway: his Exclusive Weapon is obtainable and SR duplicates come quickly.' },
  'ruo-lan': { tier: 'SS', rarity: 'SSR', reason: 'All value is locked behind Earth Type allies: Earth ATK Up 20%, Shields and damage triggers for Earth Type teams only. For every other element she is a plain attacker.' },
  'amber': { tier: 'A', rarity: 'SSR', reason: 'The tankiest wall on the roster: a 1920% Shield on her Auto Skill, a 1000% self restore with Cleanse, Max HP Up 10%, and a 2900% Ultimate Shield with Phy Damage Reflect 40%. She holds any line without support; her limits are that everything but the Class Up Max HP Up 10% is self-only, her Passive 1 Amplify grants a literal 0% in the current data, and she has no pursuit role at all.' },
  'kurosawa-shion': { tier: 'SS', rarity: 'SSR', reason: 'The EN supplier. Her Auto Skill increases the party’s EN by 4.5 every 6 seconds, her Ultimate grants the whole party EN Gain Up 45% for 24s, and her Talent Skill stacks party Basic Damage Up 15% up to three times. Every Ultimate in the team comes online faster with her on the field.' },
  'chloe': { tier: 'A', rarity: 'SSR', reason: 'Her thirteen-hit 585% Ultimate is better than it looks, and the self-inflicted Pain cost is manageable behind any healing support.' },
  'charlotte': { tier: 'S', rarity: 'SSR', reason: 'A niche S rather than a power pick: her Passive 2 after Class Up grants the whole party Dark Res Up 7% for Light into Dark matchups, and her Ultimate makes her one of only two characters who can inflict Judgment, feeding Sanction Pursuits for any Light Finisher. Her own output is middling (a nine-hit 34% per-hit Ultimate behind big self Shields). The game is young and better Light units will ship, so raise her only as far as current content demands.' },
  'rachel': { tier: 'SS', rarity: 'SSR', reason: 'Utility Sniper: her Auto Skill prioritizes furthest targets and Interrupts their skills, the Ultimate is a straight-line strike that triggers a Sanction L Pursuit on targets with the Judgment status, and kills inflict Damage Decrease 15% on enemy Sniper and Breaker Type targets. Her base ATK scaling is the second highest in the game: she sits in the rate 2.0 rarity group with Komachi Sayaka, Elena and Qing Yin, so her raw stat ceiling is far higher than her utility kit suggests.' },
  'milena': { tier: 'S', rarity: 'SSR', reason: 'A ten-hit 800% single-target Ultimate, Knockdown and Petrify control, and a passive that stacks DMG Block Down on Guardian Type targets. An SSR whose duplicates are still worth the investment.' },
  'amelie': { tier: 'S', rarity: 'SSR', reason: 'All-target specialist: the Ultimate hits all targets five times and Bleed uptime is reliable, but her Auto Skill buffs Random allies and her single-target numbers trail the SR damage leaders.' },
  'annabelle': { tier: 'A', rarity: 'SSR', reason: 'AoE Light damage with control: a seven-hit two-target Ultimate that also lands Dark ATK Down 20% and ATK SPD Down 30%, Light Res Down 5% on her Auto Skill, and party Block Penetration Up 6% after Class Up. The 385% total is modest for an SSR and she has no pursuit role, but the layered debuffs make Light teams hit harder.' },
  'sugimoto-arina': { tier: 'SS', rarity: 'SSR', reason: 'A straightforward healer: restores 630% HP to the two lowest HP allies, an Ultimate that restores 1000% HP to all party members, and Stun Res Up attached. Jessica simply does more for the same slot.' },
  'ogino-rui': { tier: 'SS', rarity: 'SSR', reason: 'Highest raw damage of any character: 850% in combined multipliers, a permanent self Physical DMG Up 20% and Crit Chance Up 18% on her Auto Skill, HP recovery on hit, and a five-hit 170% Ultimate.' },
  'lin-lin': { tier: 'S', rarity: 'SSR', reason: 'Fire debuffer and clean-up: Fire Res Down 8%, Burn on her Auto Skill, Crit Chance Down, and everything aims at the lowest HP target. Mops up for Fire Type teams.' },
  'ruby': { tier: 'SS', rarity: 'SSR', reason: 'Very strong single-target damage: every skill she has fires at one target, capped by a three-hit 900% Ultimate under an Awakening state with Electrocute Hit Rate Up 30%, a 279% three-hit Talent Skill that lands Electrocute S, and self-buffs (Attack Up 10%, Wind ATK Up 7%). She also keeps Electrocute up for Qing Yin and Li Mu Overload teams. The cheapest premium build in the game: Mission duplicates and an obtainable Exclusive Weapon make her the easiest SSR to fully max.' },
  'liz': { tier: 'B', rarity: 'SSR', reason: 'Not bad, just outmatched: the party-wide 960% Ultimate Shield (10s, Fire Res Up 10% while it holds) is thin for an Ultimate slot and one hard hit strips most of it, her passives after Class Up amount to party Fire Res Up 5% and Block Up 7%, and she inflicts no Initiator status at all, so she contributes nothing to the Pursuit system. Serviceable as an early Water Guardian, first to bench when something better arrives.' },
  'li-mu': { tier: 'S', rarity: 'SSR', reason: 'His real value is team amplification: after Class Up the whole party gains Crit DMG Up 12% AND Wind ATK Up 7%, stacking two strong buffs on one roster slot. He is also the main Electrocute Initiator, rolling Electrocute M on every hit of a six-hit Auto Skill with an Electrocute Hit Rate Up 30% rider on his Ultimate, plus Knockdown on the finisher. The 360% three-target Ultimate is modest, and the Overload chain has no released Finisher yet, but the day one ships he becomes its fuel. S now, SSS-potential pairing later.' },
  'bernardo': { tier: 'S', rarity: 'SSR', reason: 'Buff numbers too small to matter (a 5% Damage Up Auto Skill) and a Petrify chance that is Medium at best. The attitude is carrying the skills. Arena exchange unit, not a summon.' },
  'danxin': { tier: 'A', rarity: 'SSR', reason: 'A Guardian with Striker-grade growth (rate 1.5), so she scales like a DPS while tanking: a 2145% self-shield on the active, Energy damage taken cut 10%, and an ultimate that cuts basic attack damage taken 40%. PvP arena exchange unit, not a summon. Great in content that hits hard.' },
  'ojima-erina': { tier: 'SS', rarity: 'SSR', reason: 'A reliable Breaker with 345% across her Basic Attack and Talent Skill and a clean three-hit Ultimate. No team buffs, no weaknesses, no drama.' },
  'shiraishi-ai': { tier: 'SS', rarity: 'SSR', reason: 'Huge numbers (832% in combined multipliers, a four-hit 208% Ultimate) but nearly all of it prioritizes Support Type targets and cuts their healing. A PVP and anti-healing weapon first, a general damage dealer second.' },
  'andou-kana': { tier: 'SS', rarity: 'SSR', reason: 'Freeze disables the target and her skills are built on it: Freeze on a nine-hit Talent Skill and a five-hit all-targets Ultimate with wide forward coverage. With Komachi Sayaka she forms the SS Ice Break pair (see the Combo Collective tab): Kana freezes, Sayaka converts every Frozen target into Ice Break L Pursuits. A solid S on her own, and the Initiator half of the game’s best pairing.' },
  'komachi-sayaka': { tier: 'SS', rarity: 'SSR', reason: 'The Ice Break Finisher and the strongest Pursuit Finisher in the game when Freeze is kept up: a six-hit forward-area Ultimate (330% per target) that inflicts Water Res Down 10% and Skill Damage Taken Increased 15% before triggering the Ice Break L Pursuit, a separate damage channel. Every successful Ice Break Pursuit stacks Water ATK Up 8% (3 stacks after Class Up) plus party Physical DMG Up 10%, and her Talent Skill jumps from 3x40% to 3x100% per target after Class Up. SS on her own, and SSS-tier with Andou Kana supplying Freeze.' },
  'hijikata-chizuru': { tier: 'SS', rarity: 'SSR', reason: 'The best tank in the game, and it is not close: Physical Damage Taken Decreased 20% plus Water Res Up on a 4s loop, EN Gain Up 35% keeping the team casting, a self restore on every hit (34%), and after Class Up the whole party gains ATK SPD Up 12% and Physical PEN RES Up 10%. She also initiates the Earth chain, inflicting Petrify M on both her Auto Skill and her five-hit Ultimate with Petrify Hit Rate Up 35%. Tanks, sustains, buffs and feeds Pursuits at once; Charlotte cannot match this.' },
  'fujiwara-arisa': { tier: 'SS', rarity: 'SSR', reason: 'Tied for the hardest single hit in the game: a nine-hit 900% single-target Ultimate that ends in a Stun and Burn M, backed by a 435% to 585% Talent Skill and Burn S on her Auto Skill. She is also the premium Burn Initiator, keeping the Fire status up so Theodore can Detonate. Raw ceiling plus chain value; the only thing she lacks is team amplification.' },
  'jessica': { tier: 'SSS', rarity: 'SSR', reason: 'Best defensive support: a 795% Shield to all party members on an 8s cooldown, continuous healing on her Auto Skill and passives, and an Ultimate that Cleanses debuffs from all party members and applies a 1285% Shield.' },
  'belle-clumsy-cowgirl': { tier: 'S', rarity: 'SSR', reason: 'The self-sufficient Shatter Initiator: she applies her own Petrify before her five-hit all-targets Ultimate, so she triggers Stone Shatter pursuits without any feeder, on top of spread damage and small party heals. Weaknesses are real (spread damage splits, no party buffs), but she is the only unit who runs the Earth chain entirely alone.' },
  'awana': { tier: 'SSS', rarity: 'SSR', reason: 'The easiest SSR in the game to max and a must-have for Dark teams: perfect-clear stage 6 of her Investigation stage recruits her, so duplicates come with patience instead of pulls. A debuff-stacking Dark Sniper: her awakened kit chips enemies from every angle (Energy DMG Down 15%, Light ATK Down 12%, ACC Down 10%, Crit Chance Down 20%) while self-buffs (Crit Chance Up 30%, Dark ATK Up 20%) feed a 558% single-target Ultimate, and after awakening the whole party gains Light Res Up 7.5%. One of only two Ebon appliers alongside Yulia, she is the core every Dark roster is built around, and the day a Dark pursuit Finisher ships she is already on the field. Random targeting is the only tax: she cannot focus priority targets.' },
  'elena': { tier: 'SS', rarity: 'SSR', reason: 'Fire cleave pick (user verdict): an eighteen-hit all-targets Awakening ultimate with Burn M kept up by her talent clears map waves and pairs with Arisa on burn teams; single-target boss fights still favor the specialists.' },
  'victoria': { tier: 'SSS', rarity: 'SSR', reason: 'The main pick for crit damage builds (user verdict): her Auto Skill grants Crit DMG Up 40% to the two highest ATK party members, she pairs with Awana as the Dark core amplifier, and her Talent Skill lands a four-second Petrify on a 10s cooldown, the hardest single control effect in the game. The War and Music event reward track farms her directly, so a second copy needs patience instead of pulls.' },
};

// Element-view placements: the By Element view rates units inside their
// element's own context, which can differ from the global ladder (an
// element's best buffer matters more once that element has a real team).
// Only DIVERGENCES live here; every other slug falls back to its global
// GSA_TIER_PLACEMENTS tier.
export const GSA_ELEMENT_PLACEMENTS = {
  'amelie': { tier: 'SS' },  // S globally, SS with a full Wind team (user verdict)
  'belle-clumsy-cowgirl': { tier: 'SS' },  // S globally, SS in the Earth view (user verdict)
};

const elementPlacementOf = slug => GSA_ELEMENT_PLACEMENTS[slug]
  || GSA_TIER_PLACEMENTS[slug]
  || { tier: 'C', rarity: null };

const placementOf = slug =>
  GSA_TIER_PLACEMENTS[slug] || {
    tier: 'C',
    rarity: null,
    reason: 'No written assessment yet. Defaulted to C.',
  };

// SSR-only list (2026-10-08): the SR tab was dropped. SR placements above
// stay for the early-game callout and possible future re-inclusion, but only
// SSR units render here. Unplaced SSR characters default to C (the dev
// warning below flags them).
//
// RELEASE GATE: only units with pulled icon art are listed. This game
// preloads future kits and draw-table buckets into the client before the
// server enables them, and a unit's art bundle only downloads once it is
// actually encounterable in game, so "has art" = "released". Artless units stay
// off the list. Since 2026-10-15 the artless entries of that pull
// (qing-yin, leng-zhen, elena, victoria, connie) were removed from the
// published roster per user confirmation that artless = unreleased; elena
// and victoria shipped with the War and Music wave on 2026-11-10 and are
// back. leng-zhen shipped with the Echoing Melody wave on 2026-12-08 and is
// back (awaiting a tier verdict, renders in C). qing-yin, leonisse and rien
// stay gated until their portrait art is pulled from the device.
const isReleased = c => Boolean(c.icon);
const isSSR = c => (placementOf(c.slug).rarity || 'SSR') === 'SSR';

const releasedSSR = gsaCharacters.filter(c => isReleased(c) && isSSR(c));

// One section's members bucketed into tier rows, name-sorted inside a row.
// placementFn switches the source ladder (global vs element view).
const tierRows = (members, placementFn = placementOf) => GSA_TIERS
  .map(({ tier, color }) => ({
    tier,
    color,
    characters: members
      .filter(c => placementFn(c.slug).tier === tier)
      .map(c => ({ ...c, placement: placementFn(c.slug) }))
      .sort((a, b) => a.name.localeCompare(b.name)),
  }))
  .filter(t => t.characters.length > 0);

// Two views over the same SSR roster: by job (combat style) and by element
// (pursuit teams, each header showing the element's status-to-pursuit chain).
// The reasons stay here in the data file, they are not rendered on the page,
// matching the majo list.
export const GSA_TIER_VIEWS = [
  {
    view: 'job',
    label: 'By Combat Style',
    sections: GSA_JOB_SECTIONS.concat([{
      // characters with no job data yet would land here
      job: 'Unclassified',
      zh: '未分類',
    }]).map(section => {
      const { job, zh, icon } = section;
      const tiers = tierRows(releasedSSR.filter(c => (c.job ? c.job.name : 'Unclassified') === job));
      return tiers.length ? { key: job, title: job, zh, icon, note: section.note, tiers } : null;
    }).filter(Boolean),
  },
  {
    view: 'element',
    label: 'By Element',
    sections: GSA_ELEMENT_SECTIONS.concat([{
      // characters with no element data yet would land here
      element: 'Unclassified',
      zh: '未分類',
    }]).map(section => {
      const tiers = tierRows(releasedSSR.filter(c => (c.element ? c.element.name : 'Unclassified') === section.element), elementPlacementOf);
      return tiers.length ? { ...section, key: section.element, title: section.element, tiers } : null;
    }).filter(Boolean),
  },
];

// Combo Collective: the pursuit-chain pairings, one card per element family.
// UNWIRED 2026-10-17: the tier-list Combo Collective tab was removed (user: too
// confusing, rework planned); the curated data below is kept for the rework.
// Enablers apply the status, triggers fire the pursuit on final hits against
// statused targets (the pursuit is a separate damage channel with its own
// resistance stat). Members come from pursuit-roles.js; notes are editorial.
export const GSA_COMBOS = [
  {
    slug: 'lunar-ice-break',
    name: 'Lunar Ice Break',
    nameZh: '月華破冰',
    element: 'Water',
    chain: 'Freeze > Ice Break',
    chainZh: '冰凍 > 破冰',
    featured: true,
    enablers: ['andou-kana'],
    triggers: ['komachi-sayaka', 'katya'],
    note: 'The headline pairing. Kana stacks Freeze on her nine-hit Talent Skill; Sayaka converts every Frozen target into Ice Break L Pursuits after her own Water Res Down and Skill Damage Taken Increased debuffs, stacking Water ATK Up 8% on each trigger. Rated SSS as a pair; Sayaka is still SS alone.',
    noteZh: '招牌組合。小町憐奈以九段天賦技疊加冰凍；咲香先上水屬性抗性降低與技能傷害承受增加，再把冰凍目標轉為破冰L追擊，每次觸發疊加8%水屬性攻擊。成對評價SSS；單獨使用咲香仍有SS。',
  },
  {
    slug: 'storm-overload',
    name: 'Storm Overload',
    nameZh: '風暴超載',
    element: 'Wind',
    chain: 'Electrocute > Overload',
    chainZh: '觸電 > 超載',
    enablers: ['ruby', 'li-mu'],
    triggers: [],
    note: 'Ruby and Li Mu keep Electrocute on the enemy (both also carry Electrocute Hit Rate Up), but no released unit carries an Overload Finisher yet, so the chain cannot fire in the live game. Overload also inflicts Silence when it triggers, which will make the future Finisher worth waiting for.',
    noteZh: '露比與李沐維持觸電（兩人皆帶觸電命中率提升），但目前沒有已實裝角色帶有超載終結技，此鏈暫時無法發動。超載發動時會附加沉默，未來的終結技角色值得等待。',
  },
  {
    slug: 'verdict-sanction',
    name: 'Verdict Sanction',
    nameZh: '審判制裁',
    element: 'Light',
    chain: 'Judgment > Sanction',
    chainZh: '審判 > 制裁',
    enablers: ['aira', 'charlotte'],
    triggers: ['rachel'],
    note: 'Aira (a launch SR everyone has) applies Judgment S on her Talent Skill and Charlotte adds it on her Ultimate after Class Up; Rachel strikes from range with Sanction L on hit. Sanction lowers the target’s Physical RES and Energy RES, amplifying the whole team while it is up.',
    noteZh: '艾拉（人人都有的開服SR）在天賦技附加審判S，夏洛特於升階後的奧義再補上；瑞秋從遠處以制裁L收頭。制裁同時降低目標的物理與能量抗性，生效期間放大全隊輸出。',
  },
  {
    slug: 'stone-shatter',
    name: 'Stone Shatter',
    nameZh: '碎石共鳴',
    element: 'Earth',
    chain: 'Petrify > Shatter',
    chainZh: '石化 > 碎石',
    enablers: ['milena', 'hijikata-chizuru', 'bernardo'],
    triggers: ['denice', 'belle-clumsy-cowgirl'],
    note: 'The largest group: three Petrify Initiators supply two Shatter Finishers. Cowgirl Belle is the self-sufficient version, inflicting her own Petrify before the Ultimate; Shatter also lowers the target’s elemental RES except Light and Dark, so it amplifies the follow-up damage of the whole team.',
    noteZh: '人數最多的一鏈：三名石化啟動技角色供應兩名碎石終結技角色。迷糊乳牛-貝兒為自足版本，奧義前自行附上石化；碎石另會降低目標的元素抗性（光闇除外），放大全隊後續傷害。',
  },
  {
    slug: 'blaze-detonate',
    name: 'Blaze Detonate',
    nameZh: '烈焰引爆',
    element: 'Fire',
    chain: 'Burn > Detonate',
    chainZh: '燃燒 > 引爆',
    enablers: ['adele', 'lin-lin', 'fujiwara-arisa', 'danxin'],
    triggers: ['theodore'],
    note: 'Burn is the easiest status to keep up (four Initiators) and the Finisher is Theodore, the free Mission SR: Detonate S on his Talent Skill keeps a steady Pursuit stream on any content.',
    noteZh: '燃燒是最易維持的狀態（四名啟動技角色），終結技角色是任務免費SR西奧多：天賦技的引爆S穩定輸出追擊。',
  },
  {
    slug: 'ebon-abyss',
    name: 'Ebon Abyss',
    nameZh: '漆黑暗淵',
    element: 'Dark',
    chain: 'Ebon > Abyss',
    chainZh: '漆黑 > 深淵',
    enablers: ['yulia'],
    triggers: [],
    note: 'The thinnest chain: Yulia is the only Ebon Initiator, and no released unit carries an Abyss Finisher yet, so the chain cannot fire in the live game. Abyss prevents the target from being healed for a period when it triggers, the strongest Pursuit side effect against healing-reliant teams once a Finisher arrives.',
    noteZh: '最單薄的鏈：優莉雅是唯一的漆黑啟動技角色，且目前沒有已實裝角色帶有深淵終結技，此鏈暫時無法發動。深淵發動時使目標一段時間無法被治療，待終結技角色實裝後將是對續戰隊最強的追擊副作用。',
  },
];

export const gsaTierSsrCount = releasedSSR.length;

if (import.meta.env.DEV) {
  const unplaced = releasedSSR.filter(c => !GSA_TIER_PLACEMENTS[c.slug]);
  if (unplaced.length) {
    console.warn('[gsa-tier-list] SSR characters without a placement (rendered as C):', unplaced.map(c => c.slug));
  }
  const artless = gsaCharacters.filter(c => !isReleased(c));
  if (artless.length) {
    console.warn('[gsa-tier-list] artless units skipped as not yet released:', artless.map(c => c.slug));
  }
}
