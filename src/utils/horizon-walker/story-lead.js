// Lead sentence of a hero story for the character-page header summary.
// The EN template's own getCharacterSummary() only knows "." as a sentence end, so the
// ja/ko/zh pages use this for the official localized story instead.

/**
 * Gets the first sentence of a story, cut to a maximum length
 * @param {unknown} text - Story text
 * @param {number} max - Longest lead returned verbatim (longer ones are cut and end in "...")
 * @returns {string} First sentence, or an empty string when there is no text
 */
export const storyLead = (text, max = 150) => {
  const s = String(text ?? '').trim();
  if (!s) return '';
  // A sentence ends at . ! ? when a space, a closing quote or the end follows ("Re_De_Da",
  // "Yeon Chae-young" and "30cm" must not end it); the CJK enders always end it, since the
  // Japanese and Chinese stories run on right after them without a space.
  const m = s.match(/^[\s\S]*?(?:[.!?](?=[\s」』）)\]]|$)|[。！？])/);
  const lead = m ? m[0] : s;
  if (lead.length <= max) return lead;
  const cut = s.slice(0, max);
  const lastSpace = cut.lastIndexOf(' ');
  return (lastSpace > max - 20 ? cut.slice(0, lastSpace) : cut).trimEnd() + '...';
};
