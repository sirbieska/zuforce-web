# Konfiguracja audytu ZuForce — Google PageSpeed Insights

Aplikacja działa pod `/audyt/`. Frontend wysyła adres WWW do endpointu Netlify `/api/audyt`, a nie bezpośrednio do Google.

## Jednorazowe uruchomienie

1. W **Google Cloud Console** wybierz własny projekt albo utwórz nowy (np. `zuforce-audyt`).
2. W **API Library** włącz **PageSpeed Insights API**.
3. Wejdź do **APIs & Services → Credentials → Create credentials → API key**.
4. Ustaw **API restrictions → Restrict key → PageSpeed Insights API**. Ponieważ Netlify Functions nie mają stałego wychodzącego IP, w **Application restrictions** dla tej integracji pozostaw `None`. Klucz jest bezpieczniej trzymany tylko po stronie serwera. Skontroluj dostępne ograniczenia kwot w Google Cloud.
5. Przejdź do **Netlify → projekt zuforce → Project configuration → Environment variables → Add variable**.
   - Nazwa: `PAGESPEED_API_KEY`
   - Wartość: klucz skopiowany z Google Cloud
   - Zakres (scope): **Functions**; do testów uwzględnij **Deploy previews** i docelowo **Production**.
6. Uruchom nowy deploy. Sama zmiana zmiennej środowiskowej nie zawsze aktualizuje istniejące wdrożenie.
7. Otwórz podgląd `https://deploy-preview-7--zuforce.netlify.app/audyt/` i przetestuj dowolną publiczną stronę.

**Nigdy nie wpisuj klucza do czatu, kodu na GitHubie, `netlify.toml`, zmiennej zaczynającej się od `VITE_` ani w kodzie JavaScript strony.**

## Wdrożona ochrona

- Netlify Function: `netlify/functions/audyt.mjs`, metoda GET, ścieżka `/api/audyt`.
- Jedyny upstream: `www.googleapis.com/pagespeedonline/v5/runPagespeed`. Adresy prywatne, IP, localhost, domeny wewnętrzne i niestandardowe porty są odrzucane.
- Ograniczenie Netlify: maksymalnie cztery żądania w 60 s z jednego IP (egzekwowanie ma niewielkie opóźnienie).
- Pomyślnie pobrane wyniki są cache'owane w Netlify CDN przez 30 minut (`durable`). CDN uwzględnia parametr `url` w kluczu cache.
- Do przeglądarki wraca tylko niewielki podzbiór danych Lighthouse, nigdy klucz Google.
- Timeout usługi: 45 sekund. Błędy infrastruktury, złe adresy, brak klucza oraz wyczerpanie limitu mają osobne komunikaty. Przy błędzie nie są generowane fikcyjne wyniki.

## Dodatkowe kontrole przed publicznym marketingiem

- Sprawdź działanie na telefonie i desktopie dla kilku adresów (w tym błędnego).
- Weryfikuj miesięczne zużycie w Google Cloud; ustaw możliwie niski limit kwot zgodnie z planowaną liczbą użytkowników.
- Warto monitorować logi Netlify Functions i alerty nadużyć. Rate limiting per IP nie daje twardego limitu całkowitego ruchu ani gwarancji braku kosztów.
- Kosztorys ZuForce to autorski, orientacyjny model, nie wynik analizy średnich cen rynkowych. Nie zastępuje indywidualnej oferty.
- Ocena wizualna, UX biznesowe i kwestie RODO wymagają osobnej oceny.

## Test po dodaniu PAGESPEED_API_KEY

Po zapisaniu zmiennej w Netlify trzeba uruchomić **nowy deploy preview**. Funkcja Netlify odczytuje sekret w swoim środowisku runtime; istniejący deploy nie zawsze otrzyma nową wartość automatycznie.

1. Otwórz najnowszy podgląd PR #7 pod `/audyt/`.
2. Wpisz `https://studiokfryzjer.pl/` i kliknij **Oceń stronę**.
3. Oczekiwany wynik: cztery wyniki Google Lighthouse, lista realnie wykrytych problemów i orientacyjny koszt naprawy.
4. Jeśli pojawi się komunikat o braku konfiguracji, skontroluj dokładną nazwę `PAGESPEED_API_KEY` oraz dostępność dla **Functions / Deploy previews**.
5. Jeśli pojawi się komunikat o kluczu odrzuconym, sprawdź **Enabled APIs**, ograniczenia klucza i kwoty API w Google Cloud.
6. Jeśli Google zwróci limit pomiarów, odczekaj i sprawdź kwoty lub konfigurację klucza. Nie wklejaj klucza do zgłoszeń ani logów.

Sukces kompilacji na Netlify nie oznacza automatycznie sukcesu realnego pomiaru Google; należy zweryfikować to oddzielnie.
