import { getStore } from '@netlify/blobs';
import { randomInt, createHash } from 'node:crypto';

export const config = { rateLimit: { windowLimit: 120, windowSize: 60, aggregateBy: ['ip','domain'] } };
const digits = () => String(randomInt(100000000)).padStart(8, '0');
const digest = (room, pin) => createHash('sha256').update(room + ':' + pin).digest('hex');
const reply = (data, status = 200) => Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });
const denied = () => reply({error:'Sprawdź numer pokoju i PIN. Pokój mógł już wygasnąć.'}, 403);

function assign(names) {
  let order;
  do {
    order = [...names];
    for (let i = order.length - 1; i > 0; i--) {
      const j = randomInt(i+1);
      [order[i], order[j]] = [order[j], order[i]];
    }
  } while (order.some((name,i) => name === names[i]));
  return order;
}

export default async function handle(request) {
  if (request.method !== 'POST') return reply({},405);
  if (!request.headers.get('content-type')?.startsWith('application/json')) return reply({},415);
  const raw = await request.text();
  if (raw.length > 8000) return reply({},413);
  let body;
  try { body = JSON.parse(raw); } catch { return reply({},400); }
  const store = getStore({ name:'mikolajki-rooms-v1', consistency:'strong' });
  if (body?.action === 'create') {
    const names = Array.isArray(body.names) ? body.names.map(n => typeof n === 'string' ? n.trim().normalize('NFC') : '') : [];
    if (names.length < 2 || names.length > 60 || names.some(n => !n || n.length > 64 || /[\x00-\x1f]/u.test(n)) || new Set(names.map(n=>n.toLocaleLowerCase('pl'))).size !== names.length)
      return reply({error:'Wpisz od 2 do 60 różnych imion lub nicków, maksymalnie 64 znaki każde.'},400);
    const order = assign(names);
    const expires = Date.now() + 7 * 86400000;
    const pins = new Set();
    while (pins.size < names.length) pins.add(digits());
    const invites = Array.from(pins,(pin,i)=>({name:names[i],pin}));
    for (let attempt=0; attempt<5; attempt++) {
      const room = digits();
      const matches = Object.fromEntries(invites.map(({pin},i)=>[digest(room,pin),order[i]]));
      const { modified } = await store.setJSON(room,{expires,matches},{onlyIfNew:true,metadata:{expires}});
      if (modified) return reply({room,expires,invites},201);
    }
    return reply({error:'Spróbuj ponownie za chwilę.'},503);
  }
  if (body?.action !== 'reveal') return reply({},400);
  if (![body.room,body.pin].every(v=>typeof v==='string' && /^\d{8}$/.test(v))) return denied();
  const data = await store.get(body.room,{type:'json'});
  const recipient = data?.matches[digest(body.room,body.pin)];
  if (!recipient || data.expires <= Date.now()) return denied();
  return reply({recipient});
}
