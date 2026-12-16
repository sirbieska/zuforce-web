// Licznik odwiedzin zuforce.pl i Strefy Nauki.
// Prywatność: nic nie zapisujemy w przeglądarce (bez ciasteczek i localStorage).
// Jedna osoba = jeden wpis na dobę: klucz to skrót SHA-256 z (doba + IP + przeglądarka + sekret).
// Surowego IP nie przechowujemy, a skrót zmienia się każdego dnia, więc nie da się śledzić osób między dniami.
import { getStore } from '@netlify/blobs';
import { createHash } from 'node:crypto';

const SITES = new Set(['zuforce', 'nauka']);
const BOT = /bot|crawl|spider|slurp|preview|monitor|headless|lighthouse|pagespeed|facebookexternalhit|embedly|curl|wget|python|node-fetch/i;

async function count(store, site) {
  let visits = 0;
  for await (const page of store.list({ prefix: site + '/', paginate: true })) visits += page.blobs.length;
  return visits;
}

export default async function licznik(request, context) {
  const url = new URL(request.url);
  const site = url.searchParams.get('strona') || 'zuforce';
  if (!SITES.has(site)) return new Response(null, { status: 400 });
  if (request.method !== 'GET' && request.method !== 'POST') return new Response(null, { status: 405, headers: { Allow: 'GET, POST' } });

  const store = getStore({ name: 'licznik-odwiedzin-v1', consistency: 'strong' });
  if (request.method === 'POST') {
    const ua = request.headers.get('user-agent') || '';
    if (ua && !BOT.test(ua)) {
      const day = new Date().toISOString().slice(0, 10);
      const ip = context.ip || request.headers.get('x-nf-client-connection-ip') || '';
      const secret = process.env.LICZNIK_SEKRET || 'zuforce-licznik';
      const key = createHash('sha256').update([day, ip, ua, secret].join('|')).digest('hex').slice(0, 32);
      await store.set(`${site}/${day}/${key}`, '', { onlyIfNew: true });
    }
  }
  const start = Number(process.env[`LICZNIK_START_${site.toUpperCase()}`] || 0) || 0;
  const visits = start + await count(store, site);
  return Response.json({ visits }, { headers: { 'Cache-Control': 'no-store' } });
}

export const config = {
  path: '/api/licznik',
  rateLimit: { action: 'rate_limit', windowLimit: 30, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
