// Netlify Function: public PageSpeed measurement proxy; API key never reaches the browser.
import { isIP } from 'node:net';

const UPSTREAM_URL = 'https://www.googleapis.com/pagespeedonline/v5/runPagespeed';
const CATEGORIES = ['performance', 'accessibility', 'best-practices', 'seo'];
const AUDITS = [
  'is-on-https', 'viewport', 'document-title', 'meta-description', 'robots-txt',
  'crawlable-anchors', 'largest-contentful-paint', 'cumulative-layout-shift',
  'total-blocking-time', 'image-alt', 'link-name', 'button-name', 'color-contrast',
  'uses-optimized-images', 'modern-image-formats', 'uses-responsive-images',
  'errors-in-console', 'deprecations',
];
const SAFE_SUFFIXES = ['localhost', 'local', 'internal', 'test', 'invalid', 'example', 'onion'];
const CACHE_SECONDS = 1800;

function respond(status, code, message, options = {}) {
  return Response.json({ error: { code, message } }, {
    status,
    headers: {
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      ...(options.retryAfter ? { 'Retry-After': String(options.retryAfter) } : {}),
    },
  });
}

function validateUrl(value) {
  if (typeof value !== 'string' || value.length > 450 || !value.trim()) return null;
  let url;
  try { url = new URL(/^https?:\/\//i.test(value.trim()) ? value.trim() : 'https://' + value.trim()); }
  catch { return null; }

  const host = url.hostname.toLowerCase().replace(/\.$/, '');
  const labels = host.split('.');
  if (!['http:', 'https:'].includes(url.protocol) || url.port || url.username || url.password
    || !host || isIP(host) !== 0 || host.includes(':') || labels.length < 2
    || labels.some(label => !/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label))
    || labels.at(-1).length < 2 || SAFE_SUFFIXES.includes(labels.at(-1))
    || host === 'metadata.google.internal' || host.length > 253) return null;

  url.hash = '';
  return url.href;
}

function reduceReport(payload) {
  const source = payload?.lighthouseResult;
  if (!source) return null;
  const cats = {};
  for (const key of CATEGORIES) {
    const score = source.categories?.[key]?.score;
    cats[key] = { score: typeof score === 'number' && Number.isFinite(score) ? score : null };
  }
  const audits = {};
  for (const id of AUDITS) {
    const record = source.audits?.[id];
    if (!record) continue;
    audits[id] = {
      score: typeof record.score === 'number' && Number.isFinite(record.score) ? record.score : null,
      scoreDisplayMode: typeof record.scoreDisplayMode === 'string' ? record.scoreDisplayMode : '',
      numericValue: typeof record.numericValue === 'number' && Number.isFinite(record.numericValue)
        ? record.numericValue : undefined,
    };
  }
  return {
    lighthouseResult: {
      lighthouseVersion: source.lighthouseVersion ?? '',
      fetchTime: source.fetchTime ?? new Date().toISOString(),
      finalUrl: source.finalUrl ?? '',
      runtimeError: source.runtimeError ? { code: source.runtimeError.code ?? 'RUN_ERROR' } : undefined,
      categories: cats,
      audits,
    },
  };
}

export default async function auditRequest(request) {
  if (request.method !== 'GET') {
    return respond(405, 'METHOD_NOT_ALLOWED', 'To narzędzie obsługuje jedynie pomiary GET.');
  }

  const url = new URL(request.url);
  const target = validateUrl(url.searchParams.get('url'));
  if (!target) return respond(400, 'INVALID_URL', 'Wpisz poprawny adres publicznej strony WWW.');

  const apiKey = process.env.PAGESPEED_API_KEY;
  if (!apiKey) {
    return respond(503, 'NOT_CONFIGURED',
      'Audyt na żywo czeka na konfigurację klucza Google PageSpeed w ZuForce.');
  }

  const upstream = new URL(UPSTREAM_URL);
  upstream.searchParams.set('key', apiKey);
  upstream.searchParams.set('url', target);
  upstream.searchParams.set('strategy', 'mobile');
  upstream.searchParams.set('locale', 'pl');
  for (const category of CATEGORIES) upstream.searchParams.append('category', category);

  const abort = new AbortController();
  const timeout = setTimeout(() => abort.abort(), 45000);

  try {
    // Never log the upstream URL: it contains the private API key.
    const response = await fetch(upstream, {
      signal: abort.signal,
      headers: { 'Accept': 'application/json' },
      redirect: 'error',
    });

    if (response.status === 429) {
      return respond(429, 'GOOGLE_QUOTA', 'Google osiągnął limit pomiarów. Spróbuj ponownie później.', { retryAfter: 120 });
    }
    if (response.status === 403) {
      return respond(503, 'GOOGLE_PERMISSION',
        'Google odrzucił konfigurację API. Administrator ZuForce musi sprawdzić dostęp i ograniczenia klucza.');
    }
    if (response.status === 400 || response.status === 404) {
      return respond(422, 'UNAVAILABLE_URL', 'Google nie może przeanalizować tej witryny. Sprawdź dostępność strony.');
    }
    if (!response.ok) {
      return respond(502, 'GOOGLE_FAILURE', 'Usługa pomiarowa jest tymczasowo niedostępna. Spróbuj ponownie później.');
    }

    const data = await response.json();
    const compact = reduceReport(data);
    if (!compact || compact.lighthouseResult.runtimeError?.code) {
      return respond(422, 'NO_MEASUREMENT', 'Google nie zwrócił pełnych wyników tej witryny.');
    }

    // Only successful, anonymous public-website measurements are cached.
    return Response.json(compact, {
      headers: {
        'Cache-Control': 'public, max-age=0, must-revalidate',
        'Netlify-CDN-Cache-Control':
          'public, durable, s-maxage=' + CACHE_SECONDS + ', stale-while-revalidate=300',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch (error) {
    if (abort.signal.aborted) {
      return respond(504, 'GOOGLE_TIMEOUT', 'Google nie odpowiedział na czas. Spróbuj ponownie później.');
    }
    // Do not include exception text because third-party errors can contain a URL with the API key.
    return respond(502, 'NETWORK_FAILURE', 'Połączenie z usługą pomiarową nie powiodło się.');
  } finally {
    clearTimeout(timeout);
  }
}

export const config = {
  path: '/api/audyt',
  rateLimit: {
    action: 'rate_limit',
    windowLimit: 4,
    windowSize: 60,
    aggregateBy: ['ip', 'domain'],
  },
};
