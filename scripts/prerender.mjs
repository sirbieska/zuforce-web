// Prerendering (SSG) po `vite build`.
// Dla każdej podstrony renderuje React do HTML i wstawia go do <div id="root">,
// więc Google, Bing i narzędzia AI (ChatGPT, Claude, Perplexity…) widzą pełną treść
// bez uruchamiania JavaScriptu. W przeglądarce React tylko „ożywia” ten HTML (hydracja).
// Przy okazji generuje: JSON-LD, sitemap.xml i llms.txt z jednego źródła danych (src/company.ts).

import {readFile, writeFile, mkdir, rm} from 'node:fs/promises';
import {dirname, join} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const ssrDir = join(root, 'dist-ssr');
const {render, company, faq, packages, missingLegalFields, landings, auditFaq, cases, posts, author} = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href);

const site = company.url;
const today = new Date().toISOString().slice(0, 10);

const routes = [
  {path: '/', template: 'index.html', out: 'index.html', priority: '1.0'},
  {path: '/dla-salonow-beauty', template: 'dla-salonow-beauty/index.html', out: 'dla-salonow-beauty/index.html', url: '/dla-salonow-beauty/', priority: '0.9'},
  {path: '/audyt', template: 'audyt/index.html', out: 'audyt/index.html', priority: '0.8'},
  ...landings.map(l => ({path: l.path, template: 'index.html', out: l.path.slice(1) + '/index.html', priority: '0.9', meta: {title: l.title, description: l.description}, landing: l})),
  {
    path: '/realizacje', template: 'index.html', out: 'realizacje/index.html', priority: '0.8', kind: 'cases',
    meta: {title: 'Realizacje — strony WWW i aplikacje webowe z wynikami w Google | ZuForce', description: 'Strony internetowe salonów z Chełma (Studio K Fryzjer, IB Brows & Lashes) i autorskie aplikacje webowe ZuForce Fit i ZuForce Nauka. Zobacz, jak powstały.'},
  },
  ...cases.map(c => ({path: '/realizacje/' + c.slug, template: 'index.html', out: `realizacje/${c.slug}/index.html`, priority: '0.7', meta: {title: c.title, description: c.description}, caseStudy: c})),
  {
    path: '/blog', template: 'index.html', out: 'blog/index.html', priority: '0.7', kind: 'blog',
    meta: {title: 'Blog — poradniki o stronach WWW i Google dla firm | ZuForce', description: 'Praktyczne poradniki dla małych firm: ile kosztuje strona internetowa, jak założyć Profil Firmy w Google i jak być widocznym w wyszukiwarce.'},
  },
  ...posts.map(p => ({path: '/blog/' + p.slug, template: 'index.html', out: `blog/${p.slug}/index.html`, priority: '0.7', lastmod: p.updated, meta: {title: p.title, description: p.description}, post: p})),
  {
    path: '/brief', template: 'index.html', out: 'brief/index.html', priority: '0.7',
    meta: {
      title: 'Brief projektowy — zapytaj o stronę WWW | ZuForce',
      description: 'Opowiedz o swojej firmie i wymarzonej stronie internetowej. Brief zajmuje 5–10 minut i nie zobowiązuje do zamówienia. ZuForce — strony WWW dla firm z całej Polski i świata.',
    },
  },
  {
    path: '/polityka-prywatnosci', template: 'index.html', out: 'polityka-prywatnosci/index.html', priority: '0.2',
    meta: {
      title: 'Polityka prywatności i cookies | ZuForce',
      description: 'Jak ZuForce przetwarza dane osobowe z formularzy, kontaktu i darmowego audytu strony oraz jakich plików cookies używa zuforce.pl.',
    },
  },
];

// Netlify przekierowuje /adres → /adres/ (301), więc kanoniczne adresy kończą się ukośnikiem.
const pageUrl = r => r.path === '/' ? '/' : r.path + '/';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const jsonLd = data => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

function setMeta(html, url, meta) {
  const full = site + url;
  html = html.replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${full}" />`)
    .replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${full}" />`);
  if (!meta) return html;
  return html
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(meta.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(meta.description)}" />`)
    .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(meta.title)}" />`)
    .replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(meta.description)}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${esc(meta.title)}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${esc(meta.description)}" />`);
}

const business = {
  '@type': 'ProfessionalService',
  '@id': site + '/#firma',
  name: company.brand,
  ...(company.legalName && {legalName: company.legalName}),
  url: site + '/',
  logo: site + '/logo.svg',
  image: site + '/og-image.png',
  description: 'Projektowanie i tworzenie nowoczesnych stron internetowych i aplikacji webowych dla firm z całej Polski i zagranicy. Siedziba w Chełmie.',
  telephone: company.phone.replace(/\s/g, ''),
  email: company.email,
  ...(company.nip && {taxID: company.nip, vatID: company.vatPayer ? 'PL' + company.nip : undefined}),
  address: {
    '@type': 'PostalAddress',
    ...(company.street && {streetAddress: company.street}),
    ...(company.postalCode && {postalCode: company.postalCode}),
    addressLocality: company.city,
    addressRegion: company.region,
    addressCountry: company.country,
  },
  areaServed: [{'@type': 'Country', name: 'Polska'}, 'Cały świat (zdalnie)'],
  priceRange: `od ${packages[0].price} zł netto`,
  knowsAbout: ['Tworzenie stron internetowych', 'Projektowanie stron WWW', 'Strony dla salonów beauty', 'Responsive Web Design', 'React', 'Techniczne SEO', 'Aplikacje webowe'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Pakiety stron internetowych',
    itemListElement: packages.map(p => ({
      '@type': 'Offer',
      name: `Pakiet ${p.name}`,
      description: `${p.lead}. ${p.features.join(', ')}.`,
      priceSpecification: {'@type': 'PriceSpecification', minPrice: p.price, priceCurrency: 'PLN', valueAddedTaxIncluded: false},
      itemOffered: {'@type': 'Service', name: 'Strona internetowa — pakiet ' + p.name},
    })),
  },
};

function structuredData(route) {
  const website = {'@type': 'WebSite', '@id': site + '/#strona', url: site + '/', name: 'ZuForce', inLanguage: 'pl-PL', publisher: {'@id': site + '/#firma'}};
  if (route.path === '/') {
    return jsonLd({'@context': 'https://schema.org', '@graph': [business, website, {
      '@type': 'FAQPage', '@id': site + '/#faq',
      mainEntity: faq.map(f => ({'@type': 'Question', name: f.q, acceptedAnswer: {'@type': 'Answer', text: f.a}})),
    }]});
  }
  const breadcrumb = name => ({'@type': 'BreadcrumbList', itemListElement: [
    {'@type': 'ListItem', position: 1, name: 'ZuForce', item: site + '/'},
    {'@type': 'ListItem', position: 2, name, item: site + pageUrl(route)},
  ]});
  const faqPage = items => ({'@type': 'FAQPage', '@id': site + pageUrl(route) + '#faq', mainEntity: items.map(f => ({'@type': 'Question', name: f.q, acceptedAnswer: {'@type': 'Answer', text: f.a}}))});
  if (route.landing) {
    const l = route.landing;
    return jsonLd({'@context': 'https://schema.org', '@graph': [
      {'@type': 'Service', '@id': site + l.path + '/#usluga', name: l.h1 + ' ' + l.h1Accent.replace('.', ''), serviceType: l.serviceType, description: l.description,
        url: site + l.path + '/', provider: {'@id': site + '/#firma'}, areaServed: [{'@type': 'City', name: 'Chełm'}, {'@type': 'AdministrativeArea', name: 'województwo lubelskie'}]},
      {'@type': 'WebPage', url: site + l.path + '/', name: l.title, description: l.description, isPartOf: {'@id': site + '/#strona'}, inLanguage: 'pl-PL', breadcrumb: breadcrumb(l.h1 + ' ' + l.h1Accent.replace('.', ''))},
      faqPage(l.faq), website, business,
    ]});
  }
  if (route.post) {
    const p = route.post;
    return jsonLd({'@context': 'https://schema.org', '@graph': [
      {'@type': 'BlogPosting', '@id': site + pageUrl(route) + '#artykul', headline: p.h1, description: p.description, datePublished: p.published, dateModified: p.updated,
        inLanguage: 'pl-PL', mainEntityOfPage: site + pageUrl(route), image: site + '/og-image.png',
        author: {'@type': 'Person', name: author.name, url: site + '/'}, publisher: {'@id': site + '/#firma'}},
      {'@type': 'WebPage', url: site + pageUrl(route), name: p.title, isPartOf: {'@id': site + '/#strona'}, breadcrumb: {'@type': 'BreadcrumbList', itemListElement: [
        {'@type': 'ListItem', position: 1, name: 'ZuForce', item: site + '/'},
        {'@type': 'ListItem', position: 2, name: 'Blog', item: site + '/blog/'},
        {'@type': 'ListItem', position: 3, name: p.h1, item: site + pageUrl(route)},
      ]}},
      website, business,
    ]});
  }
  if (route.caseStudy) {
    const c = route.caseStudy;
    return jsonLd({'@context': 'https://schema.org', '@graph': [
      {'@type': 'CreativeWork', '@id': site + pageUrl(route) + '#realizacja', name: `${c.name} ${c.nameAccent} — strona internetowa`, description: c.description,
        url: site + pageUrl(route), image: c.screenshot, creator: {'@id': site + '/#firma'}, about: {'@type': 'LocalBusiness', name: `${c.name} ${c.nameAccent}`, url: c.url, address: {'@type': 'PostalAddress', addressLocality: c.place, addressCountry: 'PL'}}},
      {'@type': 'WebPage', url: site + pageUrl(route), name: c.title, isPartOf: {'@id': site + '/#strona'}, breadcrumb: {'@type': 'BreadcrumbList', itemListElement: [
        {'@type': 'ListItem', position: 1, name: 'ZuForce', item: site + '/'},
        {'@type': 'ListItem', position: 2, name: 'Realizacje', item: site + '/realizacje/'},
        {'@type': 'ListItem', position: 3, name: `${c.name} ${c.nameAccent}`, item: site + pageUrl(route)},
      ]}},
      website, business,
    ]});
  }
  if (route.kind === 'blog') return jsonLd({'@context': 'https://schema.org', '@graph': [{'@type': 'Blog', url: site + '/blog/', name: 'Blog ZuForce', inLanguage: 'pl-PL', publisher: {'@id': site + '/#firma'},
    blogPost: posts.map(p => ({'@type': 'BlogPosting', headline: p.h1, url: `${site}/blog/${p.slug}/`, datePublished: p.published}))}, website, business]});
  if (route.kind === 'cases') return jsonLd({'@context': 'https://schema.org', '@graph': [{'@type': 'CollectionPage', url: site + '/realizacje/', name: route.meta.title, description: route.meta.description,
    hasPart: cases.map(c => ({'@type': 'CreativeWork', name: `${c.name} ${c.nameAccent}`, url: `${site}/realizacje/${c.slug}/`}))}, website, business]});
  if (route.path === '/audyt') return jsonLd({'@context': 'https://schema.org', '@graph': [faqPage(auditFaq)]});
  if (route.meta) {
    return jsonLd({'@context': 'https://schema.org', '@graph': [{
      '@type': 'WebPage', url: site + pageUrl(route), name: route.meta.title, description: route.meta.description,
      isPartOf: {'@id': site + '/#strona'}, inLanguage: 'pl-PL',
      breadcrumb: {'@type': 'BreadcrumbList', itemListElement: [
        {'@type': 'ListItem', position: 1, name: 'ZuForce', item: site + '/'},
        {'@type': 'ListItem', position: 2, name: route.meta.title.split(' | ')[0].split(' — ')[0], item: site + pageUrl(route)},
      ]},
    }, website, business]});
  }
  return '';
}

const templates = new Map();
for (const route of routes) {
  if (!templates.has(route.template)) templates.set(route.template, await readFile(join(dist, route.template), 'utf8'));
  let html = templates.get(route.template);
  if (!html.includes('<div id="root"></div>')) throw new Error(`Brak <div id="root"></div> w ${route.template}`);
  const body = await render(route.path);
  html = setMeta(html, pageUrl(route), route.meta)
    .replace('<!--app-jsonld-->', structuredData(route))
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  if (route.path !== '/') html = html.replace('<!--app-jsonld-->', '');
  const target = join(dist, route.out);
  await mkdir(dirname(target), {recursive: true});
  await writeFile(target, html);
  console.log(`prerender ${route.path.padEnd(24)} → dist/${route.out} (${(body.length / 1024).toFixed(1)} kB HTML treści)`);
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map(r => `  <url><loc>${site}${pageUrl(r)}</loc><lastmod>${r.lastmod ?? today}</lastmod><priority>${r.priority}</priority></url>`).join('\n')}
</urlset>
`;
await writeFile(join(dist, 'sitemap.xml'), sitemap);

const fmt = n => new Intl.NumberFormat('pl-PL').format(n).replace(/\u00a0/g, ' ');
const llms = `# ZuForce — strony internetowe i aplikacje webowe

> ZuForce projektuje i tworzy nowoczesne strony internetowe oraz aplikacje webowe dla firm z całej Polski i zagranicy (siedziba: Chełm). Strony klientów osiągają średnio 3,6. pozycję w Google (Studio K Fryzjer, dane z Search Console, paź–gru 2026), a z aplikacji edukacyjnej ZuForce Nauka korzystają dwie klasy trzecie. Autorski kod (React), responsywny design, techniczne SEO i pomoc od projektu po publikację.

## Oferta i ceny (netto, ceny „od”)

${packages.map(p => `- Pakiet ${p.name} — od ${fmt(p.price)} zł: ${p.lead}. ${p.features.join('; ')}.`).join('\n')}
- Domena, hosting, dodatkowe integracje i późniejsza opieka są wyceniane osobno.
- Specjalizacja: strony dla salonów beauty (fryzjerzy, stylizacja brwi i rzęs, kosmetyczki) z integracją rezerwacji, np. Booksy.

## Najważniejsze strony

- [Strona główna](${site}/): usługi, realizacje, proces, pakiety, FAQ i kontakt.
${landings.map(l => `- [${l.h1} ${l.h1Accent.replace('.', '')}](${site}${l.path}/): ${l.description}`).join('\n')}
- [Strony dla salonów beauty](${site}/dla-salonow-beauty/): oferta i realizacje dla branży beauty.
- [Darmowy audyt strony](${site}/audyt/): ocena szybkości, dostępności, technologii i SEO (Google Lighthouse) z orientacyjnym kosztem poprawek.
- [Brief projektowy](${site}/brief/): formularz zapytania o nową stronę (5–10 minut, bez zobowiązań).
- [Polityka prywatności](${site}/polityka-prywatnosci/)

## Pozycjonowanie (SEO lokalne)

${landings.find(l => l.path === '/pozycjonowanie-chelm').sections[0].items.map(i => `- ${i.title}: ${i.text}`).join('\n')}
- Model współpracy: jednorazowa optymalizacja lub miesięczna opieka; wycena indywidualna po bezpłatnym audycie. Bez gwarancji konkretnych pozycji.

## Realizacje (opisy: ${site}/realizacje/)

- Studio K Fryzjer, Chełm — https://studiokfryzjer.pl/ (opis: ${site}/realizacje/studio-k-fryzjer/)
- IB Brows & Lashes, Chełm — https://ibbrowschelm.pl/ (opis: ${site}/realizacje/ib-brows-lashes/)
- ZuForce Fit — osobisty dziennik treningowy (aplikacja webowa).
- ZuForce Nauka — gry edukacyjne dla klasy (aplikacja webowa).

## Blog — poradniki

${posts.map(p => `- [${p.h1}](${site}/blog/${p.slug}/): ${p.description}`).join('\n')}

## Najczęstsze pytania

${faq.map(f => `### ${f.q}\n${f.a}`).join('\n\n')}

## Kontakt

- Telefon: ${company.phone}
- E-mail: ${company.email}
- Siedziba: ${company.city}, ${company.region}; obsługa zdalna w całej Polsce i na świecie
${company.legalName ? `- Firma: ${company.legalName}${company.nip ? `, NIP ${company.nip}` : ''}\n` : ''}`;
await writeFile(join(dist, 'llms.txt'), llms);

await rm(ssrDir, {recursive: true, force: true});

const missing = missingLegalFields();
if (missing.length) {
  console.warn(`\n⚠  UWAGA: brak danych firmy w src/company.ts: ${missing.join(', ')}.`);
  console.warn('   Stopka je pomija, a polityka prywatności pokazuje żółte pola [UZUPEŁNIJ]. Uzupełnij przed publikacją.\n');
}
