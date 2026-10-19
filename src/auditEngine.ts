export type AuditCategory = 'performance' | 'accessibility' | 'best-practices' | 'seo';
export type FixGroup = 'speed' | 'mobile' | 'seo' | 'security' | 'accessibility' | 'images' | 'technical';

export type Finding = {
  id: string;
  group: FixGroup;
  priority: 'wysoki' | 'średni';
  title: string;
  why: string;
  suggestion: string;
  evidence: string;
  low: number;
  high: number;
};

export type AuditReport = {
  url: string;
  scannedAt: string;
  demo: boolean;
  lighthouseVersion: string;
  scores: Record<AuditCategory, number | null>;
  overall: number | null;
  grade: number | null;
  findings: Finding[];
  metrics: { lcp: number | null; cls: number | null; tbt: number | null };
  recommendation: 'modernizacja' | 'nowa-strona' | 'utrzymanie';
};

type PsiAudit = {
  score?: number | null;
  numericValue?: number;
  scoreDisplayMode?: string;
};
type PsiPayload = {
  lighthouseResult?: {
    runtimeError?: { code?: string; message?: string };
    lighthouseVersion?: string;
    fetchTime?: string;
    finalUrl?: string;
    categories?: Record<string, { score?: number | null }>;
    audits?: Record<string, PsiAudit>;
  };
};

export const auditCategories: { key: AuditCategory; title: string; subtitle: string }[] = [
  { key: 'performance', title: 'Szybkość', subtitle: 'Czy klienci nie muszą czekać' },
  { key: 'accessibility', title: 'Wygoda', subtitle: 'Czy łatwo korzystać ze strony' },
  { key: 'best-practices', title: 'Technologia', subtitle: 'Czy strona jest poprawnie zbudowana' },
  { key: 'seo', title: 'Widoczność', subtitle: 'Czy Google rozumie stronę' },
];

export const formatter = new Intl.NumberFormat('pl-PL');
export function money(amount: number): string {
  return formatter.format(Math.round(amount / 10) * 10) + ' zł';
}

export function toSchoolGrade(score: number | null): number | null {
  if (score === null) return null;
  if (score >= 90) return 6;
  if (score >= 75) return 5;
  if (score >= 60) return 4;
  if (score >= 45) return 3;
  if (score >= 30) return 2;
  return 1;
}

export function gradeLabel(grade: number | null): string {
  return ({ 1: 'niedostateczny', 2: 'dopuszczający', 3: 'dostateczny', 4: 'dobry', 5: 'bardzo dobry', 6: 'celujący' } as Record<number, string>)[grade ?? 0] || 'brak danych';
}

export function normalizeAuditUrl(input: string): string {
  const text = input.trim();
  if (!text || text.length > 450) throw new Error('Wpisz poprawny, publiczny adres strony WWW.');
  const url = new URL(/^https?:\/\//i.test(text) ? text : 'https://' + text);
  const host = url.hostname.toLowerCase().replace(/\.$/, '');
  const invalidHost = !host.includes('.') || host === 'localhost' || host.endsWith('.localhost')
    || host.endsWith('.local') || host.endsWith('.internal') || host.endsWith('.test')
    || host.endsWith('.invalid') || /^\d+(?:\.\d+){3}$/.test(host)
    || host.includes(':') || host === '0.0.0.0';
  if (!['https:', 'http:'].includes(url.protocol) || invalidHost || url.username || url.password || url.port) {
    throw new Error('Podaj publiczny adres https:// lub http:// bez loginu i niestandardowego portu.');
  }
  url.hash = '';
  return url.href;
}

function rawScore(value: number | null | undefined): number | null {
  if (typeof value !== 'number' || !Number.isFinite(value)) return null;
  return Math.min(100, Math.max(0, Math.round(value * 100)));
}

function scoreFail(audits: Record<string, PsiAudit>, id: string, threshold = .9): boolean {
  const audit = audits[id];
  return Boolean(audit && typeof audit.score === 'number' && audit.score < threshold
    && audit.scoreDisplayMode !== 'notApplicable' && audit.scoreDisplayMode !== 'manual');
}

function numeric(audits: Record<string, PsiAudit>, id: string): number | null {
  const value = audits[id]?.numericValue;
  return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

function newFinding(id: string, group: FixGroup, priority: Finding['priority'], title: string,
  why: string, suggestion: string, evidence: string, low: number, high: number): Finding {
  return { id, group, priority, title, why, suggestion, evidence, low, high };
}

export function fromPageSpeed(input: unknown, requestedUrl: string): AuditReport {
  const response = input as PsiPayload;
  const result = response?.lighthouseResult;
  if (!result || !result.categories || result.runtimeError?.code) {
    throw new Error('Google nie zwrócił kompletnego pomiaru tej strony. Sprawdź adres lub spróbuj później.');
  }

  const audits = result.audits || {};
  const scores = {} as AuditReport['scores'];
  for (const { key } of auditCategories) scores[key] = rawScore(result.categories[key]?.score);

  const observed = Object.values(scores).filter((value): value is number => typeof value === 'number');
  if (observed.length === 0) throw new Error('Brak wystarczających danych z PageSpeed Insights.');
  const weights: Record<AuditCategory, number> = { performance: .3, accessibility: .2, 'best-practices': .2, seo: .3 };
  let weightSum = 0;
  let weightedScore = 0;
  for (const { key } of auditCategories) {
    if (scores[key] !== null) {
      weightedScore += (scores[key] as number) * weights[key];
      weightSum += weights[key];
    }
  }
  const overall = Math.round(weightedScore / weightSum);
  const findings: Finding[] = [];
  const add = (item: Finding) => findings.push(item);
  const lcp = numeric(audits, 'largest-contentful-paint');
  const cls = numeric(audits, 'cumulative-layout-shift');
  const tbt = numeric(audits, 'total-blocking-time');

  if (scoreFail(audits, 'is-on-https', 1)) {
    add(newFinding('https', 'security', 'wysoki', 'Połączenie wymaga zabezpieczenia',
      'Brak pełnego HTTPS może podważać zaufanie klientów i utrudniać bezpieczne korzystanie.',
      'Sprawdź certyfikat, przekierowania i mieszane zasoby.', 'Test HTTPS niezaliczony (Lighthouse)', 180, 450));
  }
  if (scoreFail(audits, 'viewport', 1)) {
    add(newFinding('viewport', 'mobile', 'wysoki', 'Strona może być niewygodna na telefonie',
      'Użytkownik telefonu może mieć trudność z odczytaniem treści bez przybliżania.',
      'Popraw obsługę widoków mobilnych, wielkości tekstu i układ.', 'Test konfiguracji viewport niezaliczony', 350, 950));
  }
  if (scoreFail(audits, 'document-title', 1) || scoreFail(audits, 'meta-description', 1)) {
    const title = scoreFail(audits, 'document-title', 1);
    add(newFinding('metadata', 'seo', 'średni', 'Wynik w Google potrzebuje lepszej prezentacji',
      'Tytuł i opis pomagają klientom zrozumieć, dlaczego warto kliknąć właśnie tę stronę.',
      'Zadbaj o unikalny tytuł i opis dopasowany do firmy oraz usług.',
      title ? 'Brak poprawnego tytułu strony' : 'Brak poprawnego opisu strony', 140, 350));
  }
  if (scoreFail(audits, 'robots-txt', 1) || scoreFail(audits, 'crawlable-anchors', 1)) {
    add(newFinding('indexing', 'seo', 'wysoki', 'Roboty Google mogą mieć utrudniony dostęp',
      'Niektóre elementy mogą ograniczać odkrywanie treści lub podstron.',
      'Sprawdź robots.txt i linki prowadzące do ważnych sekcji.',
      scoreFail(audits, 'robots-txt', 1) ? 'Problem z robots.txt' : 'Problemy z linkami', 150, 420));
  }
  if (lcp !== null && lcp > 4000) {
    add(newFinding('load', 'speed', 'wysoki', 'Główny widok pojawia się zbyt późno',
      'Długi czas oczekiwania szczególnie przeszkadza klientom korzystającym z telefonu.',
      'Przyspiesz wyświetlanie największego elementu, ogranicz ciężkie zasoby i skrypty.',
      'LCP: ' + (lcp / 1000).toFixed(1).replace('.', ',') + ' s (test mobilny)', 350, 850));
  } else if (tbt !== null && tbt > 600) {
    add(newFinding('blocking', 'speed', 'wysoki', 'Strona zbyt długo reaguje na działania',
      'Zbyt dużo pracy JavaScript potrafi opóźniać reakcję na dotknięcia i kliknięcia.',
      'Zredukuj i odrocz obciążające skrypty.',
      'TBT: ' + Math.round(tbt) + ' ms (test mobilny)', 300, 750));
  } else if (cls !== null && cls > .25) {
    add(newFinding('layout', 'speed', 'średni', 'Elementy przesuwają się podczas ładowania',
      'Skaczący układ utrudnia czytanie i klikanie w przyciski.',
      'Ustal miejsce na zdjęcia, banery i elementy ładowane później.',
      'CLS: ' + cls.toFixed(2).replace('.', ','), 220, 550));
  }
  if (scoreFail(audits, 'image-alt', 1) || scoreFail(audits, 'link-name', 1)
    || scoreFail(audits, 'button-name', 1) || scoreFail(audits, 'color-contrast', .9)) {
    const contrast = scoreFail(audits, 'color-contrast', .9);
    add(newFinding('a11y', 'accessibility', 'średni', 'Nie wszyscy klienci łatwo skorzystają ze strony',
      'Brak opisów elementów lub słaby kontrast utrudnia korzystanie osobom z różnymi potrzebami.',
      'Popraw kontrast, opisy zdjęć i etykiety przycisków oraz linków.',
      contrast ? 'Kontrast tekstu wymaga poprawy' : 'Wykryto problemy z opisami elementów', 250, 650));
  }
  if (scoreFail(audits, 'uses-optimized-images', .9) || scoreFail(audits, 'modern-image-formats', .9)
    || scoreFail(audits, 'uses-responsive-images', .9)) {
    add(newFinding('image', 'images', 'średni', 'Zdjęcia mogą niepotrzebnie obciążać stronę',
      'Ciężkie grafiki zwiększają zużycie transferu i mogą opóźnić wyświetlenie oferty.',
      'Dopasuj rozmiary plików i formaty zdjęć do urządzeń.', 'Test optymalizacji obrazów niezaliczony', 180, 500));
  }
  if (scoreFail(audits, 'errors-in-console', 1) || scoreFail(audits, 'deprecations', 1)) {
    add(newFinding('tech', 'technical', 'średni', 'Kod strony wymaga przeglądu',
      'Błędy lub przestarzałe mechanizmy mogą przeszkadzać w dalszym rozwoju.',
      'Sprawdź konsolę przeglądarki i zastąp przestarzałe rozwiązania.',
      'Wykryte błędy lub przestarzałe funkcje (Lighthouse)', 220, 600));
  }
  const recommendation: AuditReport['recommendation'] =
    findings.length === 0 ? 'utrzymanie' :
      overall < 50 && findings.length >= 3 ? 'nowa-strona' : 'modernizacja';

  let resultUrl = requestedUrl;
  try {
    if (result.finalUrl) {
      const finalUrl = new URL(result.finalUrl);
      if (finalUrl.protocol === 'http:' || finalUrl.protocol === 'https:') resultUrl = finalUrl.href;
    }
  } catch { /* keep submitted URL */ }

  return {
    url: resultUrl, scannedAt: result.fetchTime || new Date().toISOString(),
    demo: false, lighthouseVersion: result.lighthouseVersion || '',
    scores, overall, grade: toSchoolGrade(overall), findings,
    metrics: { lcp, cls, tbt }, recommendation,
  };
}

export function createExampleReport(): AuditReport {
  const scores: AuditReport['scores'] = { performance: 28, accessibility: 49, 'best-practices': 46, seo: 38 };
  const overall = 39;
  return {
    url: 'https://salon-przyklad.pl/', scannedAt: new Date().toISOString(),
    demo: true, lighthouseVersion: 'przykład — dane wymyślone',
    scores, overall, grade: toSchoolGrade(overall), recommendation: 'nowa-strona',
    metrics: { lcp: 5800, cls: .35, tbt: 850 },
    findings: [
      newFinding('viewport', 'mobile', 'wysoki', 'Trudno korzystać na telefonie',
        'Treści są małe, a przyciski trudne do naciśnięcia.', 'Przygotuj czytelny, responsywny układ.',
        'Przykładowy problem — niezmierzony', 350, 950),
      newFinding('load', 'speed', 'wysoki', 'Strona długo się ładuje',
        'Klient może zrezygnować przed zobaczeniem usług.', 'Zoptymalizuj obrazy i zasoby.',
        'Przykładowy LCP: 5,8 s', 350, 850),
      newFinding('metadata', 'seo', 'średni', 'W Google brakuje dobrego opisu',
        'Nawet dobra firma może wyglądać nieprofesjonalnie w wynikach wyszukiwania.',
        'Uzupełnij tytuł i opis oferty.', 'Przykładowy brak meta description', 140, 350),
      newFinding('a11y', 'accessibility', 'średni', 'Tekst i przyciski są mało czytelne',
        'Słaby kontrast utrudnia korzystanie ze strony.', 'Popraw kontrast i nazwy przycisków.',
        'Przykładowy problem z kontrastem', 250, 650),
    ],
  };
}
