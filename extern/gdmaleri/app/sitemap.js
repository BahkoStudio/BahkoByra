// Egen sitemap för gdmaleri.se. Sökvägarna = SLUGS i kopiera.mjs.
import { readFileSync } from 'node:fs';
import path from 'node:path';
const DOMAN = 'https://gdmaleri.se';
const SIDOR = ['', 'fasad-malning', 'takmalning', 'malning-invandigt', 'golv', 'brf', 'tapetsering', 'snickerier-fonster-malning', 'fasadtvatt', 'taktvatt', 'basta-malare-stockholm',
  // Ortssidorna (2026-10-14).
  'fasadmalning-bromma', 'fasadmalning-taby', 'malare-sodertalje', 'fasadmalning-lidingo', 'fasadmalning-sollentuna', 'fasadmalning-huddinge', 'fasadmalning-danderyd',
  // Integritetssidan är indexerbar på domänen (canonical, ingen noindex efter kopiera.mjs), med sedan 2026-12-21.
  'integritet'];
// lastmod = när sidornas innehåll senast ändrades (2026-12-21: omdömesantal, formulärfråga, "Under 2026").
// Uppdatera vid varje innehållsändring, aldrig utan ändring.
const ANDRAD = new Date('2026-12-21T00:00:00+01:00');
// lastmod per sida ur app/sitemap-lastmod.json: senaste commit som ändrade sidans egna källfiler.
// Filen skrivs lokalt av web/scripts/sitemap-lastmod.mjs (i web/: node scripts/sitemap-lastmod.mjs, efter commit)
// och checkas in, eftersom Vercel bygger med kort git-historik. Saknas filen, är den trasig eller
// saknas en sida i den används det fasta datumet nedan, så bygget kan aldrig falla på filen.
const perSida = () => {
  try {
    return JSON.parse(readFileSync(path.join(process.cwd(), 'app/sitemap-lastmod.json'), 'utf8'));
  } catch {
    return {};
  }
};
const datum = (alla, s, reserv) => {
  const d = alla && alla[s ? `/${s}/` : '/'];
  return typeof d === 'string' && !Number.isNaN(Date.parse(d)) ? d : reserv;
};
export default function sitemap() {
  const alla = perSida();
  return SIDOR.map((s) => ({ url: `${DOMAN}/${s ? `${s}/` : ''}`, lastModified: datum(alla, s, ANDRAD), changeFrequency: 'monthly', priority: s ? 0.8 : 1 }));
}
