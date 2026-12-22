// Egen sitemap för renaror.se. Undersidorna läses ur sidornas egen data, så en ny sida följer med själv.
import { TJANSTER, GUIDER, ORTER } from './(rr)/_rr';

const DOMAN = 'https://www.renaror.se';
const LASTMOD = new Date('2026-12-21');
export default function sitemap() {
  const sidor = ['', ...TJANSTER.map((t) => t.slug), 'brf', ...GUIDER.map((g) => g.slug), ...ORTER.map((o) => o.slug), 'integritet'];
  return sidor.map((s) => ({ url: `${DOMAN}/${s ? `${s}/` : ''}`, lastModified: LASTMOD, changeFrequency: 'monthly', priority: s ? 0.8 : 1 }));
}
