import { createHash, randomInt, randomUUID } from 'node:crypto';

const MODES = new Set(['5', '10', ...Array.from({ length: 9 }, (_, i) => `x${i + 2}`)]);
const fail = (message, status = 400) => Object.assign(new Error(message), { status });
const hash = value => createHash('sha256').update(value).digest('hex');
function deck(mode) {
  const result = [];
  if (mode.startsWith('x')) for (let b = 1; b <= 10; b++) result.push([Number(mode.slice(1)), b]);
  else for (let a = 1; a <= Number(mode); a++) for (let b = a; b <= Number(mode); b++) result.push([a, b]);
  for (let i = result.length - 1; i > 0; i--) { const j = randomInt(i + 1); [result[i], result[j]] = [result[j], result[i]]; }
  return result.slice(0, 10);
}
function leaderboard(board) {
  let rank = 0, previous = -1;
  return board.players.map(p => ({ id: p.id, name: p.name, points: p.points }))
    .sort((a, b) => b.points - a.points || a.name.localeCompare(b.name, 'pl'))
    .map((p, i) => { if (p.points !== previous) rank = i + 1; previous = p.points; return { ...p, rank }; });
}
function view(player, board) {
  const r = player.round;
  return { player: { id: player.id, name: player.name, points: player.points },
    round: r ? { id: r.id, mode: r.mode, index: r.index, length: r.questions.length, points: r.points,
      question: r.questions[r.index] || null, complete: r.index === r.questions.length } : null,
    leaderboard: leaderboard(board) };
}
export function createHandler(getStore) {
  return async request => {
    const json = (value, status = 200) => Response.json(value, { status, headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });
    try {
      if (!['GET', 'POST'].includes(request.method)) throw fail('Niedozwolona metoda.', 405);
      const store = getStore();
      if (request.method === 'GET') {
        const board = await store.get('board-v1', { type: 'json' }) || { players: [] };
        return json({ leaderboard: leaderboard(board) });
      }
      const origin = request.headers.get('origin');
      if (origin && origin !== new URL(request.url).origin) throw fail('Niedozwolone źródło żądania.', 403);
      if (!request.headers.get('content-type')?.startsWith('application/json')) throw fail('Wymagany format JSON.', 415);
      const text = await request.text();
      if (text.length > 2048) throw fail('Zbyt duże żądanie.', 413);
      let body; try { body = JSON.parse(text); } catch { throw fail('Nieprawidłowe żądanie.'); }
      if (!body || typeof body !== 'object' || Array.isArray(body)) throw fail('Nieprawidłowe żądanie.');
      if (typeof body.token !== 'string' || !/^[a-f0-9-]{36,80}$/i.test(body.token)) throw fail('Wpisz imię, aby dołączyć.', 401);
      if (!['join', 'start', 'answer', 'leave'].includes(body.action)) throw fail('Nieznana akcja.');
      const tokenHash = hash(body.token);
      // One atomic board update keeps scores and question progress consistent across devices.
      for (let attempt = 0; attempt < 12; attempt++) {
        const entry = await store.getWithMetadata('board-v1', { type: 'json' });
        const board = entry?.data || { players: [] };
        let player = board.players.find(p => p.tokenHash === tokenHash);
        let response;
        if (body.action === 'join') {
          if (!player) {
            if (typeof body.name !== 'string') throw fail('Wpisz swoje imię lub pseudonim.');
            const name = body.name.normalize('NFC').trim().replace(/\s+/g, ' ');
            if (!/^[\p{L}\p{N}][\p{L}\p{N} _-]{1,19}$/u.test(name)) throw fail('Wpisz 2–20 znaków: litery, cyfry, spację lub myślnik.');
            if (board.players.some(p => p.name.toLocaleLowerCase('pl') === name.toLocaleLowerCase('pl'))) throw fail('To imię jest już zajęte. Dodaj cyfrę lub wybierz pseudonim.', 409);
            if (board.players.length >= 500) throw fail('Ranking jest pełny. Skontaktuj się z opiekunem gry.', 503);
            player = { id: randomUUID(), tokenHash, name, points: 0, round: null };
            board.players.push(player);
          } else return json(view(player, board));
        } else {
          if (!player) throw fail('Dołącz ponownie, wpisując imię.', 401);
          if (body.action === 'leave') {
            board.players = board.players.filter(p => p !== player);
            response = { removed: true, leaderboard: leaderboard(board) };
          } else if (body.action === 'start') {
            if (!MODES.has(body.mode)) throw fail('Wybierz prawidłowy zakres.');
            if (typeof body.requestId !== 'string' || !/^[a-f0-9-]{36}$/i.test(body.requestId)) throw fail('Nieprawidłowy identyfikator rundy.');
            if (player.round?.id === body.requestId) return json(view(player, board));
            player.round = { id: body.requestId, mode: body.mode, questions: deck(body.mode), index: 0, points: 0 };
          } else {
            const r = player.round;
            if (!r || body.roundId !== r.id || !Number.isInteger(body.index)) throw fail('Runda się zmieniła. Odśwież grę.', 409);
            if (body.index < r.index && body.index >= 0) return json({ ...view(player, board), correct: true, duplicate: true });
            if (body.index !== r.index || r.index >= r.questions.length) throw fail('To działanie nie jest już aktywne.', 409);
            if (!Number.isInteger(body.answer) || body.answer < 0 || body.answer > 100) throw fail('Wpisz liczbę od 0 do 100.');
            const [a, b] = r.questions[r.index];
            if (body.answer !== a * b) return json({ ...view(player, board), correct: false });
            player.points += 10; r.points += 10; r.index++;
            response = { ...view(player, board), correct: true, awarded: 10 };
          }
        }
        const result = await store.setJSON('board-v1', board, entry ? { onlyIfMatch: entry.etag } : { onlyIfNew: true });
        if (result.modified) return json(response || view(player, board));
      }
      throw fail('Dużo osób gra jednocześnie. Spróbuj ponownie — punkty nie przepadną.', 503);
    } catch (error) {
      if (!error.status) console.error('Multiplication storage error:', error.name);
      return json({ error: error.status ? error.message : 'Nie udało się połączyć z rankingiem. Spróbuj ponownie za chwilę.' }, error.status || 503);
    }
  };
}
