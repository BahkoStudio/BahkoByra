// Egen sitemap för renaror.se. Undersidorna läses ur sidornas egen data, så en ny sida följer med själv.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { TJANSTER, GUIDER, ORTER } from './(rr)/_rr';

const DOMAN = 'https://www.renaror.se';
const LASTMOD = new Date('2026-12-21');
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
  const sidor = ['', ...TJANSTER.map((t) => t.slug), 'brf', ...GUIDER.map((g) => g.slug), ...ORTER.map((o) => o.slug), 'integritet'];
  return sidor.map((s) => ({ url: `${DOMAN}/${s ? `${s}/` : ''}`, lastModified: datum(alla, s, LASTMOD), changeFrequency: 'monthly', priority: s ? 0.8 : 1 }));
}
