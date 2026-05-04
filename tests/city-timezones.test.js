import { describe, it, expect } from 'vitest';
import countries from '../country-shortlist.json' assert { type: 'json' };
import cities from '../cities-shortlist.json' assert { type: 'json' };
import cityTimezones from 'city-timezones';

describe('City-Timezones Validation', () => {
  const allowedCountryCodes = new Set(countries.map(c => c.Alpha2Code));

  it('should have at least 50% city coverage in city-timezones', () => {
    let found = 0;
    const notFound = [];

    for (const city of cities) {
      const results = cityTimezones.lookupViaCity(city.name, city.countryCode);
      
      const hasExactMatch = results.some(r => r.iso2 === city.countryCode);
      
      if (hasExactMatch) {
        found++;
      } else {
        notFound.push({ name: city.name, countryCode: city.countryCode });
      }
    }

    const coveragePercent = (found / cities.length) * 100;
    console.log(`City-timezones coverage: ${coveragePercent.toFixed(1)}% (${found}/${cities.length})`);

    expect(coveragePercent).toBeGreaterThanOrEqual(50);
  });

  it('major cities should be found in city-timezones', () => {
    const majorCities = [
      { name: 'London', countryCode: 'GB' },
      { name: 'Paris', countryCode: 'FR' },
      { name: 'Tokyo', countryCode: 'JP' },
      { name: 'Berlin', countryCode: 'DE' },
      { name: 'Moscow', countryCode: 'RU' },
      { name: 'Beijing', countryCode: 'CN' },
      { name: 'New Delhi', countryCode: 'IN' },
      { name: 'Sydney', countryCode: 'AU' },
      { name: 'Toronto', countryCode: 'CA' },
      { name: 'Mumbai', countryCode: 'IN' },
    ];

    const notFound = [];
    for (const city of majorCities) {
      const results = cityTimezones.lookupViaCity(city.name, city.countryCode);
      const hasMatch = results.some(r => r.iso2 === city.countryCode);
      
      if (!hasMatch) {
        notFound.push(city);
      }
    }

    expect(notFound).toHaveLength(0);
  });

  it('cities found should have valid timezone data', () => {
    const sampleCities = [
      { name: 'London', countryCode: 'GB' },
      { name: 'Paris', countryCode: 'FR' },
      { name: 'Tokyo', countryCode: 'JP' },
    ];

    for (const sample of sampleCities) {
      const results = cityTimezones.lookupViaCity(sample.name, sample.countryCode);
      expect(results.length).toBeGreaterThan(0);
      expect(results[0]).toHaveProperty('timezone');
      expect(results[0].timezone).toMatch(/^[A-Za-z_\/]+$/);
    }
  });
});
