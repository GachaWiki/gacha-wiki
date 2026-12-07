// Muv-Luv Girls Garden official card portrait manifest: the game's 360x640
// card portraits on R2 under portraits/, keyed by card id (the MLGG_CARDS
// map key, e.g. 100301). 93 of the 96 worldwide-version cards have one: the
// official 360x640 illustration, or the 360x640 standee render placed on the
// collector bed color for cards that ship no illustration. The cards listed
// below have neither (their art bundles are not on the asset server yet), so
// their pages fall back to the card icon.

// Portraits replaced in place on 2026-12-06 (they used to be Spine part
// sheets): the version query bypasses the image host's 4-hour edge cache.
const MLGG_PORTRAITS_VERSIONED = new Set(['111301', '115301', '117301', '119301']);

export const MLGG_PORTRAITS_MISSING = new Set([
  '143302', // Loving Mother of the Steamy Hot Springs (Olga Volkova)
  '145302', // Refreshed Hard Worker (Elena Pastelkova)
  '162301', // Saint of the Holy Divine Realm (Liliya Oriens)
]);

// Returns 'portraits/<id>.webp' when the portrait exists, else null.
export function mlggPortrait(id) {
  if (!id || MLGG_PORTRAITS_MISSING.has(String(id))) return null;
  return `portraits/${id}.webp${MLGG_PORTRAITS_VERSIONED.has(String(id)) ? '?v=2' : ''}`;
}

// Official card icons: the game's own collector tile busts (300x240) from the
// worldwide client, on R2 under cardicons/. 162301 uses the client's standee
// bust because the card ships no illustration; the two cards below have no
// client art at all, so their tiles fall back to the framed Japan icon.
export const MLGG_CARD_ICONS_MISSING = new Set([
  '143302', // Loving Mother of the Steamy Hot Springs (Olga Volkova)
  '145302', // Refreshed Hard Worker (Elena Pastelkova)
]);

// Returns 'cardicons/<id>.webp' when the icon exists, else null.
export function mlggCardIcon(id) {
  if (!id || MLGG_CARD_ICONS_MISSING.has(String(id))) return null;
  return `cardicons/${id}.webp`;
}
