import { describe, expect, it } from 'vitest';
import { toCoachText, toCsv } from '../../main/frontend/lib/export';

const base = { date: '2026-12-09', title: 'Upper body', abWeek: 'A', text: 'Squat 80 9 8' };

describe('gym / location field', () => {
  it('adds the gym to the coach text header only when set', () => {
    expect(toCoachText({ ...base, gym: 'GoGo Express' }, 'en').split('\n')[0]).toMatch(/Upper body @ GoGo Express$/);
    expect(toCoachText(base, 'en').split('\n')[0]).not.toContain('@');
  });
  it('adds a trailing gym column to the CSV only when some session has a gym', () => {
    const withGym = toCsv([{ ...base, gym: 'GoGo Express' }], { lang: 'en' }).split('\r\n');
    expect(withGym[0]).toBe('date,ab_week,workout_type,exercise,set,reps,kg,notes,gym');
    expect(withGym[1].endsWith(',GoGo Express')).toBe(true);
    const fi = toCsv([{ ...base, gym: 'GoGo Express' }], { lang: 'fi' }).split('\r\n')[0];
    expect(fi.endsWith(';sali')).toBe(true);
    expect(toCsv([base], { lang: 'en' }).split('\r\n')[0]).toBe('date,ab_week,workout_type,exercise,set,reps,kg,notes');
  });
});
