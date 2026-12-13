import { afterEach, expect, setSystemTime, test } from 'bun:test';
import { calculateAge, calculateExperienceYears } from './getAgeAndExperience';

afterEach(() => setSystemTime());

test('getAgeAndExperience', () => {
  setSystemTime(new Date('2025-08-01'));
  const birthDate = new Date('1992-02-01');
  const startDate = new Date('2019-07-01');
  const age = calculateAge(birthDate);
  const experience = calculateExperienceYears(startDate);
  expect(age).toBe(33);
  expect(experience).toBe(6);
});
