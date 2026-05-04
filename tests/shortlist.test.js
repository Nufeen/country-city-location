import { describe, it, expect } from 'vitest';
import countries from '../country-shortlist.json' assert { type: 'json' };
import cities from '../cities-shortlist.json' assert { type: 'json' };

describe('Country-City Shortlist Validation', () => {
  const allowedCountryCodes = new Set(countries.map(c => c.Alpha2Code));

  it('country-shortlist.json should not be empty', () => {
    expect(countries.length).toBeGreaterThan(0);
  });

  it('cities-shortlist.json should not be empty', () => {
    expect(cities.length).toBeGreaterThan(0);
  });

  it('all cities should have country codes from country-shortlist', () => {
    const invalidCities = cities.filter(
      city => !allowedCountryCodes.has(city.countryCode)
    );

    expect(invalidCities).toHaveLength(0);
  });

  it('all country codes in cities should be valid', () => {
    const cityCountryCodes = new Set(cities.map(c => c.countryCode));
    const invalidCodes = [...cityCountryCodes].filter(
      code => !allowedCountryCodes.has(code)
    );

    expect(invalidCodes).toHaveLength(0);
  });
});
