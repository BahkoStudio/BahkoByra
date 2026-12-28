import Maskinsida, { maskinMetadata } from '../../Maskinsida';

/* proffsmaskiner.se/hyra-stoftavskiljare/ (byggd 2026-12-28). Text och källor i ../../maskiner.js, mallen i ../../Maskinsida.js.
   FINNS BARA PÅ KUNDDOMÄNEN: web/middleware.js skriver om adressen hit (kundsidor). */

export const metadata = maskinMetadata('hyra-stoftavskiljare');

export default function HyraStoftavskiljare() {
  return <Maskinsida slug="hyra-stoftavskiljare" />;
}
