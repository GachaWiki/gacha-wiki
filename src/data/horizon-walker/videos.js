// Horizon Walker official YouTube videos per character
// Mapped from the @official.horizonwalker channel (titles, dates, ids fetched 2026-09-18)
// Types: intro = New Vanguard reveal, costume = New Costume, affection = Affection update, preview = other previews
// Note: videos for Prisoner (죄수) and Inshin (인신) are not listed here because those characters have no wiki pages yet.
// Refreshed 2026-12-07 from the channel RSS feed + yt-dlp (new since Oct 2026: Dorothea, Min Eun-sol,
// Samarika, Berga, Yui, Vlissing, So Joo-hee, Mu Yingying, Emilia). Weapon reveal videos are not listed.

export const VIDEO_TYPE_LABELS = {
  intro: 'New Vanguard',
  costume: 'Costume',
  affection: 'Affection',
  preview: 'Preview',
};

export const HW_CHARACTER_VIDEOS = {
  araha: [
    { id: 'Oi0ITyG6lLs', type: 'preview', title: 'Body Slider Preview (Araha)', date: '2026-10-02' },
    { id: 'Xo7war0xaoY', type: 'costume', title: 'Pass Costume - Midnight Blue', date: '2024-11-19' },
  ],
  ahram: [
    { id: 'OBkXkl9cj-8', type: 'intro', title: 'New Vanguard - Ahram', date: '2026-07-12' },
  ],
  bella: [
    { id: 'GG1ASspSiAM', type: 'costume', title: 'New Costume - Latte Date', date: '2025-06-02' },
    { id: 'UEg4zBD7NKs', type: 'preview', title: 'Lobby Camera Rotation - Bella', date: '2024-11-19' },
    { id: 'gNuEz6CQliw', type: 'preview', title: 'Bella Bedroom Touch', date: '2024-09-27' },
  ],
  berga: [
    { id: '6r4Ym1lD7rk', type: 'costume', title: 'New Costume - Torta Traditional Costume', date: '2026-12-01' },
    { id: 'eqgDayrGNFc', type: 'costume', title: 'New Costume - Timid Cow Berga', date: '2025-04-15' },
    { id: 'xT1SP8cGKWw', type: 'affection', title: 'Affection Update Sneak Peek', date: '2025-04-15' },
    { id: 'GG0I9J242WY', type: 'intro', title: 'New Vanguard - Berga', date: '2025-04-15' },
  ],
  echidna: [
    { id: '2-HQodof8tk', type: 'costume', title: 'New Costume - A Simple Dream', date: '2026-01-25' },
    { id: 'PfpiaxqUu_s', type: 'intro', title: 'New Vanguard - Echidna', date: '2026-01-25' },
  ],
  efreeti: [
    { id: 'vPxI9tlx8r8', type: 'preview', title: 'Body Slider Preview', date: '2025-09-02' },
    { id: '92hTeOW4CGw', type: 'affection', title: 'Affection Update Sneak Peek', date: '2025-06-17' },
    { id: '7lLr2rtfU4g', type: 'intro', title: 'New Vanguard - Efreeti', date: '2025-06-17' },
    { id: '0fWQmpay6Z0', type: 'costume', title: 'New Costume - Blazing Flame', date: '2025-06-17' },
  ],
  emilia: [
    { id: 'hBYGpiynacE', type: 'costume', title: 'New Costume - Private Checkup', date: '2026-10-06' },
    { id: 'pCyXrmXTBiE', type: 'affection', title: 'Affection Update Sneak Peek', date: '2025-12-02' },
    { id: 'C2NO2FFs7V4', type: 'costume', title: 'New Costume - Combat Field Medic', date: '2025-12-01' },
    { id: 'YRIsK-R7ztI', type: 'intro', title: 'New Vanguard - Emilia', date: '2025-12-01' },
  ],
  eugenia: [
    { id: 'EDGWNDYkgLE', type: 'intro', title: 'New Vanguard - Eugenia', date: '2026-02-23' },
  ],
  everette: [
    { id: 'QEqno0n1B_Y', type: 'costume', title: 'New Costume - Chiffon Sunset Vacation', date: '2025-07-13' },
    { id: 'n9Pikj1YcPg', type: 'costume', title: 'New Costume - Golden China Dress', date: '2025-03-03' },
    { id: 'PFw7FBoXLlY', type: 'costume', title: 'New Costume - Thousand-Year Grace', date: '2024-09-10' },
  ],
  fammene: [
    { id: 'wCWzztjYjms', type: 'costume', title: "New Costume - A Widow's Secret Weapon", date: '2026-03-24' },
    { id: 'zZ11JIjQJQg', type: 'affection', title: 'Affection Update Sneak Peek', date: '2025-02-04' },
    { id: 'rQe5bXiMxQ0', type: 'costume', title: 'New Costume - Long-Hidden Love', date: '2025-02-02' },
    { id: 'cSpvr9ZaLDE', type: 'costume', title: 'New Costume - Glowing Red Somewhere', date: '2024-12-18' },
    { id: 'Xn9Z3SUtMF4', type: 'costume', title: 'New Costume - Viva Magenta Bunny Girl', date: '2024-10-08' },
    { id: 'G7Jafwd5JP4', type: 'intro', title: 'New Vanguard - Beautiful Fammene', date: '2024-10-07' },
  ],
  garud: [
    { id: 'kl6_Io5jKSo', type: 'intro', title: 'New Vanguard - Garud', date: '2026-09-17' },
  ],
  griselda: [
    { id: '5aSTV12L3HA', type: 'costume', title: 'New Costume - Midday Maman', date: '2026-02-05' },
    { id: '5CNB6sb4qo4', type: 'costume', title: 'New Costume - Cozy Breakfast', date: '2025-06-17' },
    { id: '2EPKgcCDfLU', type: 'costume', title: 'New Costume - Thoroughly Soaked Griselda', date: '2025-04-25' },
    { id: '8w0HWYOYcUM', type: 'costume', title: 'Winter Event Pass Costume - Joy of the Holy Night', date: '2024-12-18' },
    { id: 'lrB2Bu1PMGQ', type: 'intro', title: 'New Vanguard - Griselda', date: '2024-12-18' },
  ],
  ines: [
    { id: 'HUJcGP3ORe0', type: 'affection', title: 'Affection Update Sneak Peek', date: '2025-10-21' },
    { id: 'JVYPdBArt6M', type: 'costume', title: 'New Costume - Recess Runaway', date: '2025-10-19' },
    { id: '9T8ZGzO_Jao', type: 'costume', title: 'New Costume - Ghost of the First Night', date: '2024-11-19' },
    { id: 'P5y0DVRnwlk', type: 'costume', title: 'New Costume - Cool Beach Vacation', date: '2024-09-19' },
  ],
  juha: [
    { id: '9u_zPbNayX4', type: 'costume', title: 'New Costume - Divinity Special Task Force', date: '2025-03-31' },
  ],
  kalina: [
    { id: 'jM-OiOIv99c', type: 'costume', title: 'New Costume - Joyous Knot of the Silent Night', date: '2025-12-22' },
    { id: 'QV4Lv1btGSY', type: 'costume', title: 'Pass Costume - Tight-Fit Bloomers', date: '2024-12-17' },
    { id: 'oGYl1RhGNaA', type: 'preview', title: 'Lobby Camera Rotation - Kalina', date: '2024-11-19' },
  ],
  kalma: [
    { id: 'HOqF6waV2Oo', type: 'costume', title: 'New Costume - Collar of Burning Submission', date: '2026-04-20' },
    { id: 'rkoNMvJ0au0', type: 'intro', title: 'New Vanguard - Kalma', date: '2025-08-13' },
    { id: 'MFZed7UrR08', type: 'affection', title: 'Affection Update Sneak Peek', date: '2025-08-12' },
    { id: 'H39Z-SdtLTQ', type: 'costume', title: "New Costume - Devil's Scheme Lingerie", date: '2025-08-12' },
  ],
  kaul: [
    { id: '1CSq5NhBWc0', type: 'affection', title: 'Affection Update Sneak Peek', date: '2025-11-03' },
    { id: 'BnBZHbiptd0', type: 'costume', title: 'New Costume - Unwavering Submission', date: '2025-11-03' },
    { id: 't0nQSfZWt9c', type: 'intro', title: 'New Vanguard - Kaul', date: '2025-11-03' },
  ],
  'kim-ga-young': [
    { id: 'EfbEIIMc3nw', type: 'affection', title: 'Affection Update Sneak Peek', date: '2025-12-15' },
    { id: 'Pfu7uYUVLI0', type: 'costume', title: 'New Costume - Bold at Heart Lingerie', date: '2025-12-15' },
  ],
  kilon: [
    { id: 'eTWRG0oOWJs', type: 'costume', title: 'New Costume - Collar of Loyalty', date: '2025-04-13' },
    { id: 'yoA3FijDfko', type: 'costume', title: 'New Costume - Warrior Queen of the Wilds', date: '2025-03-31' },
  ],
  korabi: [
    { id: 'ZspglgsmaUA', type: 'affection', title: 'Affection Update Sneak Peek', date: '2025-09-09' },
    { id: 'HYNGTksqM_s', type: 'costume', title: 'New Costume - Witch of Ardor', date: '2025-09-08' },
    { id: 'svkLH8dC-D4', type: 'intro', title: 'New Vanguard - Korabi', date: '2025-09-08' },
  ],
  kotoha: [
    { id: 'RSJa5ynx7qQ', type: 'intro', title: 'New Vanguard - Kotoha', date: '2026-08-09' },
  ],
  leah: [
    { id: 'ApZFEWzsKuY', type: 'affection', title: 'Affection Update Sneak Peek', date: '2025-09-29' },
    { id: 'rv9yfExC3p0', type: 'costume', title: 'New Costume - Purring Temptation Lingerie', date: '2025-09-28' },
    { id: 'LM8MtmNeDwM', type: 'intro', title: 'New Vanguard - Leah', date: '2025-09-25' },
    { id: 'w-mPZV418Yk', type: 'preview', title: 'Leah Preview', date: '2025-09-08' },
  ],
  lisandria: [
    { id: 'I8fwVB-wFks', type: 'costume', title: 'New Costume - Chained Devotion', date: '2026-03-09' },
    { id: 'SUcoV5ebD7c', type: 'affection', title: 'Affection Update Sneak Peek', date: '2025-07-30' },
    { id: 'EHv8r7zCgGk', type: 'costume', title: 'New Costume - Thorny Guilt Lingerie', date: '2025-07-28' },
  ],
  luise: [
    { id: 'LagIMvQMorQ', type: 'costume', title: 'New Costume - Flame China Dress', date: '2025-02-17' },
    { id: 'rWD8KCNIbxc', type: 'costume', title: 'New Costume - Beach Glow Vacation', date: '2024-09-19' },
  ],
  mahari: [
    { id: 'Nv1KjZ5MeAA', type: 'costume', title: 'New Costume - Gently Soaked Mahari', date: '2025-04-25' },
    { id: 'VEQt5yB0GdM', type: 'affection', title: 'Affection Update Sneak Peek', date: '2025-01-21' },
    { id: 'oiWtAsdTypI', type: 'costume', title: 'New Costume - Secret Date', date: '2025-01-21' },
    { id: '3k8LGq6coKo', type: 'intro', title: 'New Vanguard - Mahari', date: '2025-01-20' },
  ],
  marhim: [
    { id: 'fANf4c-uMcQ', type: 'costume', title: 'New Costume - Completely Soaked', date: '2025-01-21' },
    { id: 'CwNxDPh8qsQ', type: 'costume', title: 'New Costume - Hot Spring Care', date: '2024-12-30' },
    { id: 'upCnPY6NOpQ', type: 'affection', title: 'Affection Update Sneak Peek', date: '2024-12-24' },
    { id: 'XRS9lO9P43U', type: 'costume', title: 'New Costume - Black Cat Vacation', date: '2024-10-02' },
    { id: '60Wj3XyeDZs', type: 'intro', title: 'New Vanguard - Bloodbath Marhim', date: '2024-09-09' },
  ],
  marika: [
    { id: 'TntqJGAnMGw', type: 'intro', title: 'New Vanguard - Marika', date: '2026-05-04' },
  ],
  matrotho: [
    { id: 'Tp7VoYEHjQQ', type: 'preview', title: 'Body Slider Preview', date: '2026-04-15' },
    { id: 'WvFe4RCpamI', type: 'costume', title: 'New Costume - Hushed Feelings Lingerie', date: '2025-05-07' },
    { id: '8eGzvF7i4D0', type: 'affection', title: 'Affection Update Sneak Peek', date: '2025-04-28' },
    { id: 'oHSo1XVRYpg', type: 'costume', title: 'New Costume - Skipping the New Semester', date: '2025-03-03' },
  ],
  maximilia: [
    { id: 'pRqRKHt10Qk', type: 'costume', title: 'New Costume - Lady Violet', date: '2026-03-24' },
    { id: 'gGbvVoARUUg', type: 'intro', title: 'New Vanguard - Maximilia', date: '2026-03-23' },
  ],
  'mu-ying-ying': [
    { id: 'acnW8DfmOLI', type: 'costume', title: 'New Costume - Sweet & Spooky Vampire Bride', date: '2026-10-16' },
    { id: 'qgb5-aeZ9ps', type: 'intro', title: 'New Vanguard - Mu Yingying', date: '2026-10-14' },
  ],
  mira: [
    { id: '_lyOGiknabs', type: 'intro', title: 'New Vanguard - Mira', date: '2026-05-28' },
  ],
  mirana: [
    { id: 'h2uKr-0g8ZQ', type: 'intro', title: 'New Vanguard - Mirana', date: '2026-05-27' },
  ],
  nari: [
    { id: '1Wky6JA-o1s', type: 'affection', title: 'Affection Update Sneak Peek', date: '2025-02-18' },
    { id: '1i2i4qhr348', type: 'costume', title: 'New Costume - Steel Special Task Force', date: '2025-02-17' },
    { id: 'ydkDLLQauXY', type: 'intro', title: 'New Vanguard - Nari', date: '2025-02-17' },
  ],
  nika: [
    { id: 'indnoW9UKGE', type: 'costume', title: 'New Costume - Hot Spring Part-Timer', date: '2025-01-21' },
    { id: 'JqLEdomCiJM', type: 'costume', title: 'New Costume - Soaked Through', date: '2024-12-30' },
    { id: 'AeqdqNBWbv4', type: 'affection', title: 'Affection Update Sneak Peek', date: '2024-12-24' },
    { id: '0zBVmxuIEQQ', type: 'costume', title: 'New Costume - Angelic Vacation', date: '2024-10-08' },
  ],
  nymset: [
    { id: 'R4yxmC4SAfA', type: 'costume', title: 'New Costume - Fresh Cherry Vacation', date: '2025-08-04' },
    { id: 'HZYEx2z3ujI', type: 'costume', title: 'New Costume - After-School Extra Lessons', date: '2025-06-02' },
    { id: 'mQBvA5Ie55E', type: 'affection', title: 'Affection Update Sneak Peek', date: '2025-05-30' },
  ],
  nonoha: [
    { id: 'riMYD0G6fyY', type: 'affection', title: 'Affection Update Sneak Peek', date: '2025-11-18' },
    { id: 'lDcmt7XLfrQ', type: 'costume', title: 'New Costume - Sky-High Uniform', date: '2025-11-18' },
  ],
  olivia: [
    { id: 'nELOnXT4jDo', type: 'preview', title: 'Body Slider Preview', date: '2026-02-17' },
    { id: '5xYQQDhs9Cs', type: 'costume', title: 'New Costume - Magnal Night Lingerie', date: '2025-11-16' },
    { id: 'b_jQHqEnAT0', type: 'preview', title: 'Body Slider Preview (Bedroom)', date: '2025-05-26' },
    { id: 'eVcMy2I8B48', type: 'preview', title: 'Body Slider: Private Champagne Party', date: '2025-05-21' },
    { id: 'ue-bclWhGmc', type: 'affection', title: 'Affection Update Sneak Peek', date: '2025-03-18' },
    { id: 'lnfmvAxWEnA', type: 'costume', title: 'New Costume - Private Champagne Party', date: '2025-03-17' },
    { id: '_he7BTyaJSM', type: 'intro', title: 'New Vanguard - Olivia', date: '2025-03-17' },
  ],
  osla: [
    { id: 'sbH5wpony8s', type: 'costume', title: 'New Costume - Work Memo', date: '2025-01-21' },
    { id: '7aJUyz2_r_4', type: 'preview', title: 'Osla Affection Event Preview', date: '2024-07-23' },
  ],
  palekar: [
    { id: 'hovOtK0TCAM', type: 'affection', title: 'Affection Update Sneak Peek', date: '2025-12-23' },
    { id: 'Kp7mqInUOL0', type: 'costume', title: 'New Costume - Teachings of the Silent Night', date: '2025-12-22' },
    { id: 'PfIdW5A10cU', type: 'intro', title: 'New Vanguard - Palekar', date: '2025-12-22' },
  ],
  pantheri: [
    { id: 'r6GbIMV_u8o', type: 'affection', title: 'Affection Update Sneak Peek', date: '2025-04-01' },
    { id: 'niUwsXji3m4', type: 'costume', title: 'New Costume - Playful Maid', date: '2025-03-16' },
    { id: 'PqN1dn1JImY', type: 'costume', title: 'New Costume - Chilling Grim Reaper', date: '2024-11-04' },
  ],
  samarika: [
    { id: 'kit3b-sp7i0', type: 'costume', title: 'New Costume - A Heartfelt Holy Night', date: '2026-12-01' },
    { id: 'jar2ouyBAdI', type: 'costume', title: 'New Costume - Maid of Silent Service', date: '2025-06-30' },
  ],
  'so-joo-hee': [
    { id: 'r6FTtIuLNkc', type: 'costume', title: 'New Costume - Too Much to Contain', date: '2026-10-19' },
    { id: 'hxzCo_jlGIM', type: 'costume', title: 'New Costume - Unbeaten Heart', date: '2025-08-10' },
    { id: 'ZyW7RWfPsmE', type: 'costume', title: 'New Costume - Work Memo', date: '2024-11-04' },
  ],
  valeta: [
    { id: 'FkOlsm2f81A', type: 'costume', title: 'New Costume - Lock of Rapture', date: '2026-03-09' },
    { id: 'd7qqIKrA8U0', type: 'intro', title: 'New Vanguard - Moon Guardian Valeta', date: '2024-10-22' },
    { id: 'il5hYHCfALk', type: 'costume', title: 'New Costume - Angel of Purity', date: '2024-10-22' },
    { id: '_YNy07gAhtA', type: 'affection', title: 'Affection Update', date: '2024-10-22' },
  ],
  vlissing: [
    { id: 'Kz8HGXX7Y4M', type: 'costume', title: 'New Costume - Sealed Pride', date: '2026-10-26' },
    { id: 'CQuBq6iRloA', type: 'affection', title: 'Affection Update Sneak Peek', date: '2025-08-26' },
    { id: 'W_N_7LjD-gw', type: 'costume', title: 'New Costume - Finally, Tonight Lingerie', date: '2025-08-24' },
    { id: 'KdLOgwarev4', type: 'costume', title: 'New Costume - Angel of Mercy', date: '2024-11-13' },
  ],
  'yeon-chae-young': [
    { id: '5kr42JsHFAk', type: 'costume', title: 'New Costume - Unyielding Heart', date: '2025-08-10' },
    { id: '31Djkt6tkqU', type: 'costume', title: 'New Costume - Red Mark', date: '2025-02-17' },
  ],
  yeonwoo: [
    { id: 'TwZemeDhte8', type: 'intro', title: 'New Vanguard - Yeonwoo', date: '2025-07-15' },
    { id: 'tEuZ-e8LfLQ', type: 'preview', title: 'Yeonwoo Preview', date: '2025-07-07' },
  ],
  yui: [
    { id: 'hxaYdlW_SZI', type: 'costume', title: 'New Costume - Vampire Hunter', date: '2026-11-02' },
    { id: 'EbhI5Fp-w_Y', type: 'affection', title: 'Affection Update Sneak Peek', date: '2025-05-19' },
    { id: 'cLjNr-9XL3c', type: 'costume', title: 'New Costume - Long-Dreamed First Lingerie', date: '2025-05-18' },
    { id: 'eE2qoeeheNk', type: 'intro', title: 'New Vanguard - Matsumoto Yui', date: '2025-05-16' },
    { id: 'jnlcC_muJsw', type: 'preview', title: 'Matsumoto Yui Teaser', date: '2025-05-08' },
  ],
  yvonna: [
    { id: 'eF7ud9osljg', type: 'costume', title: 'New Costume - Frostfire Smile Maid', date: '2026-01-11' },
    { id: 'f3dM2Zt2JzY', type: 'preview', title: 'Body Slider Preview (Affection)', date: '2025-04-10' },
    { id: 'pZtGHKIOz64', type: 'preview', title: 'Body Slider Preview', date: '2025-04-10' },
    { id: 'A10tghFYy18', type: 'costume', title: 'New Costume - Smiling Demon', date: '2024-11-26' },
    { id: 'QypXAiPB-qY', type: 'costume', title: 'New Costume - Hidden True Feelings Lingerie', date: '2024-10-02' },
    { id: 'bfhqMoXhLHk', type: 'affection', title: 'Affection Update', date: '2024-09-30' },
    { id: '6SRhASpvUhU', type: 'intro', title: 'New Vanguard - Smiling Maiden Yvonna', date: '2024-09-25' },
  ],
  'dorothea': [
    { id: 'AFgZvwKjTxE', type: 'costume', title: 'New Costume - Dressed for Desire', date: '2026-11-13' },
    { id: 'ZivrtC2ZNIk', type: 'intro', title: 'New Vanguard - Dorothea', date: '2026-11-12' },
  ],
  'min-eun-sol': [
    { id: 'Lcg9U3pGyZU', type: 'costume', title: 'New Costume - Dress of Everlasting Devotion', date: '2026-11-17' },
    { id: 'LBGTPv5s7R0', type: 'preview', title: 'Body Slider Preview (Min Eun-sol)', date: '2026-11-17' },
  ],
};

// Videos for a character slug, newest first (channel order)
export function getVideosBySlug(slug) {
  return HW_CHARACTER_VIDEOS[slug] || [];
}
