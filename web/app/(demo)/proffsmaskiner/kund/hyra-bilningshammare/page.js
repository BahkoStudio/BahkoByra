import Maskinsida, { maskinMetadata } from '../../Maskinsida';

/* proffsmaskiner.se/hyra-bilningshammare/ (byggd 2026-12-28). Text och källor i ../../maskiner.js, mallen i ../../Maskinsida.js.
   FINNS BARA PÅ KUNDDOMÄNEN: web/middleware.js skriver om adressen hit (kundsidor). */

export const metadata = maskinMetadata('hyra-bilningshammare');

export default function HyraBilningshammare() {
  return <Maskinsida slug="hyra-bilningshammare" />;
}
