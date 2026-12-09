/**
 * Real workout sessions logged by Vesa, as recorded in the Treenipäiväkirja sheet
 * (https://docs.google.com/spreadsheets/d/1D0jNGvkOZhwb2qfzIA8iFSDTDZCd8ywIxZZP3oTnAq8, 2026-12-09 rows)
 * and in the Valmentaja chat (2026-12-09 10:37, "Tämän päivän tulokset").
 *
 * The Muistio text is Vesa's message verbatim. Neither source names the gym, so `gym` is empty:
 * set it in Muistio if the session was at GoGo Express.
 */
import type { Session } from '../lib/store';

export const LOGGED_SESSIONS: readonly Session[] = [
  {
    id: 'logged-2026-12-09',
    date: '2026-12-09',
    title: 'Alakroppa',
    abWeek: 'A',
    text: [
      'Kyykky 95 8 8 8',
      'Mave 95 8 8 8',
      'Takareisikoukistus 80 8 10 85 10',
      'Lähentäjä 70 10 15 15',
      'Loitontaja 70 10 15 15',
      'Standing calf 75 10 80 10 10',
    ].join('\n'),
    plan: null,
  },
];
