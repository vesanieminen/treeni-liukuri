/**
 * Merges the built-in logged sessions (real data, data/logged-sessions.ts) into app state.
 * Pure and idempotent: a session is added when no stored session has the same id or the same date
 * with any text. Nothing existing is overwritten or removed.
 */
import type { AppState, Session } from './store';

export function missingLogged(s: AppState, logged: readonly Session[]): Session[] {
  return logged.filter(
    (l) => !s.sessions.some((x) => x.id === l.id || (x.date === l.date && x.text.trim().length > 0)),
  );
}

export function mergeLogged(s: AppState, logged: readonly Session[]): AppState {
  const add = missingLogged(s, logged);
  if (!add.length) return s;
  return { ...s, sessions: [...s.sessions, ...add].sort((a, b) => a.date.localeCompare(b.date)) };
}
