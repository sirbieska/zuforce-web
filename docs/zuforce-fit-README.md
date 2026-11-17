# ZuForce Fit — prywatny panel (wersja MVP)

Gałąź: `feature/zuforce-fit-private`. Nie publikować przed konfiguracją bazy i loginu.

## Funkcje
- E-mail + hasło przez Supabase Auth, bez publicznej rejestracji.
- Dziennik jedzenia z makro, szybkie wstępne posiłki, zapisywanie po dacie.
- FBW A/B i historia sesji.
- Historia wagi i pasa, dzienne kcal i białko.
- Dane zapisywane w Supabase; Row Level Security ogranicza dostęp do właściciela.

## Instalacja
1. Utwórz prywatny projekt Supabase we właściwym regionie UE.
2. W SQL Editor uruchom `docs/zuforce-fit-schema.sql`.
3. Authentication → Providers → Email: wyłącz **Allow new users to sign up**.
4. Authentication → Users → Add user: utwórz swoje konto (nie zapisuj hasła w repo).
5. Ustaw Supabase Project URL oraz **publishable/anon key** w `public/fit/config.js`. Publiczny klucz anon jest przeznaczony do przeglądarki; nigdy nie używaj `service_role`.
6. Testuj `/fit/` na Netlify Deploy Preview (przed połączeniem gałęzi z main).
7. Przetestuj brak dostępu bez loginu oraz RLS z drugim kontem testowym (jeżeli utworzone); przetestuj zapis i usuwanie danych.
8. Po weryfikacji scal do main i sprawdź `https://zuforce.pl/fit/`.

Uwaga: aplikacja jest **nieaktywna** do chwili skonfigurowania Supabase. Nie przechowuje danych lokalnie, więc bez bazy nie udaje zapisywania. Makro dań to jedynie szacunki; dla dokładności używaj etykiet. Brak wsparcia dla edycji wpisów w MVP, jest usuwanie i ponowny zapis.

## Bezpieczeństwo
- Dane znajdują się w bazie, nie w publicznym pliku JSON ani localStorage aplikacji.
- Supabase Auth zarządza sesją w przeglądarce; unikaj współdzielonych urządzeń.
- RLS chroni rekordy nawet przy bezpośrednich żądaniach API.
- Ustaw ograniczenie pochodzenia, MFA jeżeli dostępne, i politykę retencji/eksportu danych w projekcie Supabase.
