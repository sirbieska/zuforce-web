import { getStore } from '@netlify/blobs';

export const config = { schedule: '17 * * * *' };
export default async function cleanup() {
  const store = getStore({name:'mikolajki-rooms-v1',consistency:'strong'});
  for await (const page of store.list({paginate:true})) {
    for (const {key} of page.blobs) {
      const entry = await store.getMetadata(key);
      if (entry?.metadata?.expires <= Date.now()) await store.delete(key);
    }
  }
  return new Response(null, {status:204});
}
