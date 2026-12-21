// Egen sitemap för gdmaleri.se. Sökvägarna = SLUGS i kopiera.mjs.
const DOMAN = 'https://gdmaleri.se';
const SIDOR = ['', 'fasad-malning', 'takmalning', 'malning-invandigt', 'golv', 'brf', 'tapetsering', 'snickerier-fonster-malning', 'fasadtvatt', 'taktvatt', 'basta-malare-stockholm',
  // Ortssidorna (2026-10-14).
  'fasadmalning-bromma', 'fasadmalning-taby', 'malare-sodertalje', 'fasadmalning-lidingo', 'fasadmalning-sollentuna', 'fasadmalning-huddinge', 'fasadmalning-danderyd',
  // Integritetssidan är indexerbar på domänen (canonical, ingen noindex efter kopiera.mjs), med sedan 2026-12-21.
  'integritet'];
// lastmod = när sidornas innehåll senast ändrades (2026-12-21: omdömesantal, formulärfråga, "Under 2026").
// Uppdatera vid varje innehållsändring, aldrig utan ändring.
const ANDRAD = new Date('2026-12-21T00:00:00+01:00');
export default function sitemap() {
  return SIDOR.map((s) => ({ url: `${DOMAN}/${s ? `${s}/` : ''}`, lastModified: ANDRAD, changeFrequency: 'monthly', priority: s ? 0.8 : 1 }));
}
