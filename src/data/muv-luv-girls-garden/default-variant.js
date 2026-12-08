// Variant page routing for Muv-Luv Girls Garden. Style Card pages are the
// main pages: /characters/<student-slug>/<variant-name-slug>/ (official EN
// titles only). Student hub pages live at /characters/<student-slug>/.
import { MLGG_CARDS } from './game-data.js';
import { girlsGardenCharacters } from './characters.js';

export function variantSlug(titleEn) {
  return String(titleEn).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

// URL for a specific card; null when the card is Japan-only (no EN title).
export function mlggCardHref(slug, card) {
  if (!card.titleEn) return null;
  return `/guides/muv-luv-girls-garden/characters/${slug}/${variantSlug(card.titleEn)}/`;
}

// Students with at least one worldwide Style Card: the only ones that have pages.
export function mlggGlobalStudents() {
  return girlsGardenCharacters.filter(c => c.cards.some(k => k.titleEn));
}

// URL for the student's main card: the game's default Style Card when known,
// else their first worldwide card; Japan-only students have no page (null).
export function mlggVariantHref(slug) {
  const ch = girlsGardenCharacters.find(c => c.slug === slug);
  const global = ch ? ch.cards.filter(c => c.titleEn) : [];
  if (!global.length) return null;
  const def = Object.values(MLGG_CARDS).find(g => g.slug === slug && g.def);
  const pick = (def && global.find(c => c.n === def.n)) || global[0];
  return mlggCardHref(slug, pick);
}
