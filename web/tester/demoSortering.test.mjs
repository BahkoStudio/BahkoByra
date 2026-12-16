import test from 'node:test';
import assert from 'node:assert/strict';
import { sortera, SVAR } from '../app/komponenter/demoSortering.js';

const { igang, hemsida, vill } = SVAR;

test('SEO-kunden passar oavsett hemsida', () => {
  assert.equal(sortera({ igang: igang.ja, hemsida: hemsida.bra, vill: vill.google }), 'PASSAR');
  assert.equal(sortera({ igang: igang.ja, vill: vill.bada }), 'PASSAR');
});

test('ingen, gammal eller verkningslös hemsida passar', () => {
  assert.equal(sortera({ igang: igang.ja, hemsida: hemsida.gammal, vill: vill.ny }), 'PASSAR');
  assert.equal(sortera({ igang: igang.ja, hemsida: hemsida.ingaKunder, vill: vill.vetInte }), 'PASSAR');
  assert.equal(sortera({ igang: igang.ja, hemsida: hemsida.ingen, vill: vill.ny }), 'PASSAR');
});

test('bra hemsida och vill ha ny blir KOLLA', () => {
  assert.equal(sortera({ igang: igang.ja, hemsida: hemsida.bra, vill: vill.ny }), 'KOLLA');
});

test('företag som inte är igång blir KOLLA', () => {
  assert.equal(sortera({ igang: igang.nej, vill: vill.google }), 'KOLLA');
});

test('tomma, saknade eller felstavade svar blir KOLLA och kastar aldrig', () => {
  assert.equal(sortera({}), 'KOLLA');
  assert.equal(sortera(undefined), 'KOLLA');
  assert.equal(sortera(null), 'KOLLA');
  assert.equal(sortera({ igang: 'ja, vi är igång', vill: vill.google }), 'KOLLA');
});
