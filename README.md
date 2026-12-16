# ZuForce — zuforce.pl

Vite + React 19. Strony są **prerenderowane przy budowaniu (SSG)**: pełna treść jest w HTML,
więc Google i narzędzia AI widzą ją bez JavaScriptu, a React w przeglądarce tylko ją „ożywia” (hydracja).

## Start
```bash
npm install
npm run dev      # tryb deweloperski (bez prerenderingu)
npm run build    # build produkcyjny + prerendering wszystkich podstron
npm run preview  # podgląd builda; testuj adresy z ukośnikiem, np. /brief/
```

## Jak to działa
- `src/entry-server.tsx` renderuje aplikację do HTML (React `prerenderToNodeStream`).
- `scripts/prerender.mjs` wstawia ten HTML do szablonów w `dist/`, ustawia meta tagi każdej podstrony
  i generuje z jednego źródła danych: **JSON-LD** (firma, oferta, FAQ), **sitemap.xml** i **llms.txt**.
- Nowa podstrona = dodaj trasę w `src/App.tsx` **i** w tablicy `routes` w `scripts/prerender.mjs`.

## Gdzie co edytować
- `src/theme.css` — wspólny motyw (niebieska paleta, przyciski, karty, nagłówek) dla wszystkich podstron.
- `src/blog.ts` — artykuły bloga (`/blog/<slug>/`). Nowy wpis = nowy obiekt w tablicy `posts`.
- `src/cases.ts` — realizacje (`/realizacje/<slug>/`).
- `src/landings.ts` — podstrony usługowe (`/strony-internetowe-chelm/`, `/pozycjonowanie-chelm/`).
- Aplikacje `/fit` i `/nauka` mają własne style i nie korzystają z tego motywu.

## Dane firmy
Wszystkie dane (nazwa, NIP, adres, telefon, e-mail, pakiety, FAQ) są w **`src/company.ts`**.
Build wypisuje ostrzeżenie, dopóki brakuje danych wymaganych prawem.

## Do zrobienia przed publikacją
1. Uzupełnij `src/company.ts` (pełna nazwa z CEIDG, NIP, adres).
2. Daj do sprawdzenia `src/PrivacyPolicy.tsx` osobie znającej RODO.
3. Po wdrożeniu: Google Search Console → prześlij `https://zuforce.pl/sitemap.xml`,
   sprawdź „Sprawdzanie adresu URL” → „Wyświetl zindeksowaną stronę”.

## Wdrożenie
Netlify: build `npm run build`, publish `dist` (bez zmian w netlify.toml).
