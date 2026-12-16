/* Sorteringen i demoformuläret (bahkobyra.se/demo, /kontakt, /forslag).

   Avgör om den som svarat passar för en gratis demo. Svaret syns BARA i Mathias
   mejl (PASSAR eller KOLLA först i ämnesraden). Besökaren får aldrig ett nej:
   en KOLLA läser Mathias själv och kan ändå säga ja.

   Passar = företaget är igång OCH (vill ha fler kunder via Google, eller har
   ingen, gammal eller verkningslös hemsida). Mathias beslut 2026-12-16.
   Allt annat, också tomma eller okända svar, blir KOLLA. */

export const SVAR = {
  igang: { ja: 'Ja, vi är igång', nej: 'Nej, vi startar snart' },
  hemsida: {
    ingen: 'Vi har ingen',
    gammal: 'Den är gammal',
    ingaKunder: 'Den är bra men ger inga kunder',
    bra: 'Vi har en bra',
  },
  vill: {
    google: 'Fler kunder via Google',
    ny: 'En ny hemsida',
    bada: 'Båda',
    vetInte: 'Vet inte än',
  },
};

export function sortera(svar) {
  const { igang, hemsida, vill } = svar || {};
  if (igang !== SVAR.igang.ja) return 'KOLLA';
  if (vill === SVAR.vill.google || vill === SVAR.vill.bada) return 'PASSAR';
  const svag = [SVAR.hemsida.ingen, SVAR.hemsida.gammal, SVAR.hemsida.ingaKunder];
  return svag.includes(hemsida) ? 'PASSAR' : 'KOLLA';
}
