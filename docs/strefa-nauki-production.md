# ZuForce learning production

Production entry: https://zuforce.pl/nauka/

The Netlify production repository `sirbieska/zuforce-web` proxies `/nauka/*` and the exact `/api/nauka` route to the published learning Site. The existing D1 database remains authoritative, preserving account passwords, the pinned `sirbieska` administrator, class invitation code, records and histories. There is no destructive database migration or duplicate account store.

The Site must be public for the proxy to work. Each API operation still verifies the game's session and class permissions. New teacher/class registration is disabled server-side. The Site API only accepts its own Origin or the two exact ZuForce HTTPS origins. Session cookies are HttpOnly, Secure, host-only, SameSite=None, Partitioned; proxy responses bind them to zuforce.pl. API responses are no-store. Visitors do not need ChatGPT accounts.

`integration/netlify-production.toml` is the exact routing configuration used in the existing repo; no marketing-site source or old-game storage is changed. Remove those three learning redirects to roll back the new entry point without affecting stored data.

The original `/tabliczka-mnozenia/` and Netlify Blobs board stay intact. Optional score import verifies the original browser token by calling the old server's `join` operation without a name; it only reads an existing profile and cannot create an unknown player. Claims are applied once to the logged-in learning account. Subsequent old-game play is not synchronized.

`integration/netlify/learning.mjs` is an unused standalone-store alternative, not part of this production deployment.
