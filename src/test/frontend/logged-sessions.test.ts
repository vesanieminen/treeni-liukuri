import { describe, expect, it } from 'vitest';
import { LOGGED_SESSIONS } from '../../main/frontend/data/logged-sessions';
import { mergeLogged, missingLogged } from '../../main/frontend/lib/logged';
import { toCsv } from '../../main/frontend/lib/export';
import type { AppState } from '../../main/frontend/lib/store';

const empty = (): AppState => ({
  version: 1,
  sessions: [],
  rest: null,
  schedule: { weekdays: [1, 3, 5], rotation: ['Yläkroppa', 'Alakroppa'] },
  demo: false,
});

// Treenipäiväkirja 2026-12-09 rows (A, Alakroppa), one set per row: [exercise, set, reps, kg]
const SHEET_2026_12_09: [string, number, number, number][] = [
  ['Kyykky', 1, 8, 95], ['Kyykky', 2, 8, 95], ['Kyykky', 3, 8, 95],
  ['Mave', 1, 8, 95], ['Mave', 2, 8, 95], ['Mave', 3, 8, 95],
  ['Takareisikoukistus', 1, 8, 80], ['Takareisikoukistus', 2, 10, 80], ['Takareisikoukistus', 3, 10, 85],
  ['Lähentäjä', 1, 10, 70], ['Lähentäjä', 2, 15, 70], ['Lähentäjä', 3, 15, 70],
  ['Loitontaja', 1, 10, 70], ['Loitontaja', 2, 15, 70], ['Loitontaja', 3, 15, 70],
  ['Standing calf', 1, 10, 75], ['Standing calf', 2, 10, 80], ['Standing calf', 3, 10, 80],
];

describe('logged sessions (real 2026-12-09 lower-body log)', () => {
  it('parses to exactly the Treenipäiväkirja set rows', () => {
    const [csv] = [toCsv([...LOGGED_SESSIONS], { lang: 'en' })];
    const rows = csv.trim().split('\r\n').slice(1).map((r) => r.split(','));
    const got = rows.map((r) => [r[3], Number(r[4]), Number(r[5]), Number(r[6])]);
    expect(got).toEqual(SHEET_2026_12_09);
    expect(rows.every((r) => r[0] === '2026-12-09' && r[1] === 'A' && r[2] === 'Alakroppa')).toBe(true);
  });

  it('merges once and never overwrites an existing session on that date', () => {
    const once = mergeLogged(empty(), LOGGED_SESSIONS);
    expect(once.sessions).toHaveLength(1);
    expect(mergeLogged(once, LOGGED_SESSIONS)).toBe(once);
    const own: AppState = { ...empty(), sessions: [{ id: 's-2026-12-09', date: '2026-12-09', title: 'Oma', text: 'Kyykky 60 5', plan: null }] };
    expect(missingLogged(own, LOGGED_SESSIONS)).toHaveLength(0);
    expect(mergeLogged(own, LOGGED_SESSIONS).sessions[0].text).toBe('Kyykky 60 5');
  });
});
