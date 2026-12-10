// Zone Nova Character Builds Data
import { ZONE_NOVA_CHARACTERS } from './characters.js';
import { helaBuild } from './character-builds/hela.js';
import { apepBuild } from './character-builds/apep.js';
import { naiyaBuild } from './character-builds/naiya.js';
import { pennyBuild } from './character-builds/penny.js';
import { apolloBuild } from './character-builds/apollo.js';
import { morganLeFayBuild } from './character-builds/morgan-le-fay.js';
import { thorBuild } from './character-builds/thor.js';
import { gaiaBuild } from './character-builds/gaia.js';
import { horusBuild } from './character-builds/horus.js';
import { odinBuild } from './character-builds/odin.js';
import { guinevereBuild } from './character-builds/guinevere.js';
import { artemisBuild } from './character-builds/artemis.js';
import { friggaChaosBuild } from './character-builds/frigga.js';
import { freyaBuild } from './character-builds/freya.js';
import { athenaBuild } from './character-builds/athena.js';
import { afroditeBuild } from './character-builds/afrodite.js';
import { gluttonyBeelzebubBuild } from './character-builds/gluttony-beelzebub.js';
import { ibarakiDojiBuild } from './character-builds/ibaraki-doji.js';
import { lustAsmodeusBuild } from './character-builds/lust-asmodeus.js';
import { sigurdBuild } from './character-builds/sigurd.js';
import { ninaBuild } from './character-builds/nina.js';
import { jorogumoBuild } from './character-builds/jorogumo.js';
import { lilyBuild } from './character-builds/lily.js';
import { shutenDojiBuild } from './character-builds/shuten-doji.js';
import { heraBuild } from './character-builds/hera.js';
import { chiyaBuild } from './character-builds/chiya.js';
import { lokiBuild } from './character-builds/loki.js';
import { tamamoNoMaeBuild } from './character-builds/tamamo-no-mae.js';
import { prideLuciferBuild } from './character-builds/pride-lucifer.js';
import { wrathSamaelBuild } from './character-builds/wrath-samael.js';
import { hiyoriBuild } from './character-builds/hiyori.js';
import { sharinBuild } from './character-builds/sharin.js';
import { jillBuild } from './character-builds/jill.js';
import { anubisBuild } from './character-builds/anubis.js';
import { arthurBuild } from './character-builds/arthur.js';
import { bastetBuild } from './character-builds/bastet.js';
import { bedivereBuild } from './character-builds/bedivere.js';
import { belphegarBuild } from './character-builds/belphegar.js';
import { borsBuild } from './character-builds/bors.js';
import { brynhildBuild } from './character-builds/brynhild.js';
import { fenrirBuild } from './character-builds/fenrir.js';
import { ootakemaruBuild } from './character-builds/ootakemaru.js';
import { suzukagozenBuild } from './character-builds/suzuka-gozen.js';
import { milaBuild } from './character-builds/mila.js';
import { nahemaBuild } from './character-builds/nahema.js';
import { paimonBuild } from './character-builds/paimon.js';
import { yuaBuild } from './character-builds/yua.js';
import { cleopatraBuild } from './character-builds/cleopatra.js';
import { erikaBuild } from './character-builds/erika.js';
import { greedMammonBuild } from './character-builds/greed-mammon.js';
import { jeanneDarcBuild } from './character-builds/jeanne-darc.js';
import { kelaBuild } from './character-builds/kela.js';
import { kellerBuild } from './character-builds/keller.js';
import { lancelotBuild } from './character-builds/lancelot.js';
import { leviathanBuild } from './character-builds/leviathan.js';
import { laviniaBuild } from './character-builds/lavinia.js';
import { lyraBuild } from './character-builds/lyra.js';
import { medusaBuild } from './character-builds/medusa.js';
import { merlinBuild } from './character-builds/merlin.js';
import { mordredBuild } from './character-builds/mordred.js';
import { nephthysBuild } from './character-builds/nephthys.js';
import { niniBuild } from './character-builds/nini.js';
import { poseidonBuild } from './character-builds/poseidon.js';
import { roseBuild } from './character-builds/rose.js';
import { setBuild } from './character-builds/set.js';
import { shannaBuild } from './character-builds/shanna.js';
import { shuBuild } from './character-builds/shu.js';
import { snowGirlBuild } from './character-builds/snow-girl.js';
import { tefnutBuild } from './character-builds/tefnut.js';
import { veronicaBuild } from './character-builds/veronica.js';
import { yuisBuild } from './character-builds/yuis.js';
import { zashikiWarashiBuild } from './character-builds/zashiki-warashi.js';

// Character builds data structure - imports from individual character build files
export const CHARACTER_BUILDS = {
  // Hela Build - SSR Chaos DPS
  hela: helaBuild,

  // Naiya Build - SSR Ice Supporter
  naiya: naiyaBuild,

  // Apep Build - SSR Wind Tank
  apep: apepBuild,

  // Penny Build - SSR Wind Tank
  penny: pennyBuild,

  // Apollo Build - SSR Fire Supporter
  apollo: apolloBuild,

  // Morgan Le Fay Build - SSR Holy Supporter
  'morgan-le-fay': morganLeFayBuild,

  // Thor Build - SSR Holy Tank Tank
  thor: thorBuild,

  // Gaia Build - SSR Holy HP Scaling Healer
  gaia: gaiaBuild,

  // Horus Build - SSR Holy DOT Disruptor
  horus: horusBuild,

  // Odin Build - SSR Fire DOT Controller
  odin: odinBuild,

  // Guinevere Build - SSR Fire Defense Scaling Tank
  guinevere: guinevereBuild,

  // Artemis Build - SSR Wind Berserker DPS
  artemis: artemisBuild,

  // Frigga Build - SSR Chaos DOT Disruptor
  frigga: friggaChaosBuild,

  // Freya Build - SSR Ice Normal Attack Speed Carry
  freya: freyaBuild,

  // Athena Build - SSR Wind Normal Attack Speed Supporter
  athena: athenaBuild,

  // Afrodite Build - SSR Holy Crit Scaling Warrior DPS
  afrodite: afroditeBuild,

  // Gluttony - Beelzebub Build - SSR Ice Energy Control Disruptor
  'gluttony-beelzebub': gluttonyBeelzebubBuild,

  // Ibaraki-doji Build - SSR Fire Ultimate Damage Amplification Disruptor
  'ibaraki-doji': ibarakiDojiBuild,

  // Lust - Asmodeus Build - SSR Wind Crit Attacker
  'lust-asmodeus': lustAsmodeusBuild,

  // Sigurd Build - SSR Fire Crit-based Enhanced Ultimate DPS
  sigurd: sigurdBuild,

  // Nina Build - SSR Ice DPS
  nina: ninaBuild,

  // Jorogumo Build - SSR Chaos AOE Healer
  jorogumo: jorogumoBuild,

  // Lily Build - SSR Ice Tank Tank
  lily: lilyBuild,

  // Shuten-doji Build - SSR Wind DOT DPS
  'shuten-doji': shutenDojiBuild,

  // Hera Build - SSR Chaos DOT DPS
  hera: heraBuild,

  // Chiya Build - SSR Ice Crit Enhanced Ultimate DPS
  chiya: chiyaBuild,

  // Loki Build - SSR Chaos Disruptor
  loki: lokiBuild,

  // Tamamo-no-Mae Build - SSR Fire Ultimate Support Supporter
  'tamamo-no-mae': tamamoNoMaeBuild,

  // Pride-Lucifer Build - SSR Chaos Defense Scaling Tank
  'pride-lucifer': prideLuciferBuild,

  // Wrath-Samael Build - SSR Chaos Tank Tank with Neutralize
  'wrath-samael': wrathSamaelBuild,

  // Hiyori Build - SSR Chaos Destroyer Shield Destroy DPS
  hiyori: hiyoriBuild,

  // Sharin Build - UR Fire Ultimate Team Supporter
  sharin: sharinBuild,

  // Jill Build - SSR Holy ATK Scaling Tenacity Healer
  jill: jillBuild,


  // Anubis Build - SSR Chaos Healer
  'anubis': anubisBuild,

  // Arthur Build - SSR Holy Destroyer
  'arthur': arthurBuild,

  // Bastet Build - SR Wind Destroyer
  'bastet': bastetBuild,

  // Bedivere Build - SSR Ice Disruptor
  'bedivere': bedivereBuild,

  // Belphegar Build - SR Chaos Disruptor
  'belphegar': belphegarBuild,

  // Bors Build - SSR Fire Supporter
  'bors': borsBuild,

  // Brynhild Build - SSR Holy Warrior
  'brynhild': brynhildBuild,
  // Fenrir Build - SSR Ice Disruptor
  'fenrir': fenrirBuild,
  // Ootakemaru Build - SSR Ice Attacker
  'ootakemaru': ootakemaruBuild,
  // Suzuka Gozen Build - SSR Holy Destroyer
  'suzuka-gozen': suzukagozenBuild,
  // Mila Build - SSR Chaos Supporter
  'mila': milaBuild,
  // Nahema Build - SSR Fire Tank
  'nahema': nahemaBuild,
  // Paimon Build - SSR Ice Healer
  'paimon': paimonBuild,
  // Yua Build - SSR Holy Disruptor
  'yua': yuaBuild,

  // Cleopatra Build - SSR Chaos Destroyer
  'cleopatra': cleopatraBuild,

  // Erika Build - SSR Wind Disruptor
  'erika': erikaBuild,

  // Greed Mammon Build - SR Chaos Destroyer
  'greed-mammon': greedMammonBuild,

  // Jeanne D Arc Build - SSR Wind Healer
  'jeanne-darc': jeanneDarcBuild,

  // Kela Build - SR Holy Healer
  'kela': kelaBuild,

  // Keller Build - SSR Ice Warrior
  'keller': kellerBuild,

  // Lancelot Build - SR Holy Tank
  'lancelot': lancelotBuild,

  // Leviathan Build - SR Wind Attacker
  'leviathan': leviathanBuild,

  // Lavinia Build - SSR Fire Healer
  'lavinia': laviniaBuild,

  // Lyra Build - SSR Fire Destroyer
  'lyra': lyraBuild,

  // Medusa Build - SSR Wind Healer
  'medusa': medusaBuild,

  // Merlin Build - SSR Fire Attacker
  'merlin': merlinBuild,

  // Mordred Build - SR Fire Warrior
  'mordred': mordredBuild,

  // Nephthys Build - SSR Fire Destroyer
  'nephthys': nephthysBuild,

  // Nini Build - SR Ice Disruptor
  'nini': niniBuild,

  // Poseidon Build - SSR Ice Tank
  'poseidon': poseidonBuild,

  // Rose Build - SR Ice Destroyer
  'rose': roseBuild,

  // Set Build - SSR Fire Attacker
  'set': setBuild,

  // Shanna Build - SR Fire Attacker
  'shanna': shannaBuild,

  // Shu Build - SR Wind Disruptor
  'shu': shuBuild,

  // Snow Girl Build - SR Ice Healer
  'snow-girl': snowGirlBuild,

  // Tefnut Build - SR Holy Attacker
  'tefnut': tefnutBuild,

  // Veronica Build - SSR Holy Tank
  'veronica': veronicaBuild,

  // Yuis Build - SSR Holy Attacker
  'yuis': yuisBuild,

  // Zashiki-warashi Build - SR Fire Supporter
  'zashiki-warashi': zashikiWarashiBuild,
};

// Generate builds for available characters only
export function getAllCharacterBuilds() {
  const builds = {};

  // Only include characters that have explicit builds defined
  Object.keys(CHARACTER_BUILDS).forEach(characterSlug => {
    const character = ZONE_NOVA_CHARACTERS.find(c => c.slug === characterSlug);
    if (character) {
      builds[characterSlug] = {
        ...CHARACTER_BUILDS[characterSlug],
        character: character,
      };
    }
  });

  return builds;
}

// Helper functions for generating default builds
function getDefaultBuildType(role, characterClass) {
  const buildTypes = {
    DPS: {
      Warrior: 'Frontline Fighter',
      Destroyer: 'Magic Damage Dealer',
      Attacker: 'Critical Striker',
    },
    Tank: {
      Tank: 'Defensive Tank',
    },
    Healer: {
      Healer: 'Support Healer',
    },
    Supporter: {
      Supporter: 'Team Support',
    },
    Disruptor: {
      Disruptor: 'Control Specialist',
    },
  };

  return buildTypes[role]?.[characterClass] || 'Balanced Build';
}

function getDefaultDescription(role, characterClass) {
  const descriptions = {
    DPS: 'Focus on maximizing damage output through appropriate stat building and skill prioritization.',
    Tank: 'Prioritize defense and HP to protect allies and control the battlefield.',
    Healer: 'Maximize healing output and support capabilities to keep the team alive.',
    Supporter: 'Enhance team performance through strategic buff application and support.',
    Disruptor: 'Control enemies through debuffs and crowd management techniques.',
  };

  return descriptions[role] || "A balanced build optimized for the character's abilities and role.";
}

// Get specific character build
export function getCharacterBuild(slug) {
  const allBuilds = getAllCharacterBuilds();
  return allBuilds[slug];
}

// Get builds by role
export function getBuildsByRole(role) {
  const allBuilds = getAllCharacterBuilds();
  return Object.values(allBuilds).filter(build => build.role === role);
}

// Get builds by class
export function getBuildsByClass(characterClass) {
  const allBuilds = getAllCharacterBuilds();
  return Object.values(allBuilds).filter(build => build.character?.class === characterClass);
}

// Export all character builds for easy access
export const ALL_CHARACTER_BUILDS = getAllCharacterBuilds();
