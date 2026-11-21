import { getStore } from '@netlify/blobs';

export default async function handleVisit(request) {
  if (request.method !== 'GET' && request.method !== 'POST') {
    return new Response(null, { status: 405, headers: { Allow: 'GET, POST' } });
  }
  const store = getStore({ name: 'mikolajki-visits-v1', consistency: 'strong' });
  if (request.method === 'POST') {
    const id = request.headers.get('X-Visit-Id') || '';
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) {
      return new Response(null, { status: 400 });
    }
    await store.set(id.toLowerCase(), '1', { onlyIfNew: true });
  }
  let visits = 0;
  for await (const page of store.list({ paginate: true })) visits += page.blobs.length;
  return Response.json({ visits }, { headers: { 'Cache-Control': 'no-store' } });
}
