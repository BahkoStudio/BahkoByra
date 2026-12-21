// Egen sitemap för brommatradgardsservice.se. Sökvägarna = SLUGS i kopiera.mjs.
const DOMAN = 'https://brommatradgardsservice.se';
const SIDOR = ['', 'snorojning', 'tradgardsskotsel-brf', 'tradgardsskotsel', 'hackklippning', 'integritet'];
// lastmod = när sidornas innehåll senast ändrades (2026-12-21: formulärfråga, integritetssida). Uppdatera vid varje ändring.
const LASTMOD = new Date('2026-12-21');
export default function sitemap() {
  return SIDOR.map((s) => ({ url: `${DOMAN}/${s ? `${s}/` : ''}`, lastModified: LASTMOD, changeFrequency: 'monthly', priority: s ? 0.8 : 1 }));
}
