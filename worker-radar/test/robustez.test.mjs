import test from 'node:test';
import assert from 'node:assert/strict';
import { renderFeedAtom, renderHilo, renderDigest } from '../src/paginas.js';
import { parsearFeed, enlaceHttp, fechaIso } from '../src/feed.js';

const base = { titulo: 't', link: 'https://x.com/a', fuente: 'F', resumen: 'r' };

test('RSS y hilo no fallan con una fecha inválida guardada', () => {
  assert.doesNotThrow(() => renderFeedAtom({ origen: 'https://r', items: [{ ...base, fecha: 'basura' }] }));
  assert.doesNotThrow(() => renderHilo([{ ...base, fecha: 'basura' }]));
});

test('enlaces no http(s) no llegan a un href', () => {
  const html = renderDigest({
    hoy: '2026-12-01', ayer: '2026-11-30', itemsAyer: [],
    itemsHoy: [{ ...base, link: 'javascript:alert(1)', contexto: { titulo: 'c', link: 'data:text/html,x' } }],
  });
  assert.ok(!html.includes('javascript:'));
  assert.ok(!html.includes('data:text/html'));
});

test('el parser descarta enlaces no http(s)', () => {
  const xml = '<rss><item><title>x</title><link>javascript:alert(1)</link></item></rss>';
  assert.equal(parsearFeed(xml)[0].link, '');
  assert.equal(enlaceHttp(' https://a.com/x '), 'https://a.com/x');
});

test('fechaIso normaliza RFC 822 y rechaza basura', () => {
  assert.equal(fechaIso('Mon, 01 Dec 2026 10:00:00 GMT'), '2026-12-01T10:00:00.000Z');
  assert.equal(fechaIso('basura'), null);
});
