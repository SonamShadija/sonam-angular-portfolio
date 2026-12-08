import { YearsPipe, yearsOfExperience } from './experience';

describe('yearsOfExperience', () => {
  it('counts whole years since June 2020', () => {
    expect(yearsOfExperience(new Date(2026, 9, 31))).toBe(6);
    expect(yearsOfExperience(new Date(2027, 4, 31))).toBe(6);
    expect(yearsOfExperience(new Date(2027, 5, 1))).toBe(7);
  });

  it('YearsPipe replaces every %YEARS% token', () => {
    const out = new YearsPipe().transform('%YEARS%+ years, %YEARS% total');
    expect(out).not.toContain('%YEARS%');
  });
});
