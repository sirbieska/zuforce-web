// Dokleja licznik odwiedzin do stron Strefy Nauki (/nauka), które są serwowane przez proxy
// z osobnego projektu. Sama aplikacja Nauki nie jest zmieniana.
// Bezpiecznie: modyfikuje tylko odpowiedzi HTML 200 na GET; przy jakimkolwiek błędzie zwraca oryginał.
export default async (request: Request, context: { next: () => Promise<Response> }) => {
  const response = await context.next();
  try {
    if (request.method !== 'GET' || response.status !== 200) return response;
    if (!(response.headers.get('content-type') || '').includes('text/html')) return response;
    const html = await response.text();
    if (!html.includes('</body>') || html.includes('/licznik.js')) return new Response(html, response);
    const tag = '<script src="/licznik.js" data-strona="nauka" defer></script>';
    const headers = new Headers(response.headers);
    headers.delete('content-length');
    return new Response(html.replace('</body>', tag + '</body>'), { status: response.status, statusText: response.statusText, headers });
  } catch {
    return response;
  }
};

export const config = { path: ['/nauka', '/nauka/', '/nauka/*'], excludedPath: ['/nauka/*.js', '/nauka/*.css', '/nauka/*.png', '/nauka/*.jpg', '/nauka/*.webp', '/nauka/*.svg'] };
