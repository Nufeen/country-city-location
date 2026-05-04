import { describe, it, expect } from 'vitest';
import pkg from '../index.js';

describe('Package Exports', () => {
  it('should export full countries list', () => {
    expect(pkg.countries).toBeInstanceOf(Array);
    expect(pkg.countries.length).toBeGreaterThan(0);
  });

  it('should export full cities list', () => {
    expect(pkg.cities).toBeInstanceOf(Array);
    expect(pkg.cities.length).toBeGreaterThan(0);
  });

  it('should export countries shortlist', () => {
    expect(pkg.countriesShortlist).toBeInstanceOf(Array);
    expect(pkg.countriesShortlist.length).toBeGreaterThan(0);
    expect(pkg.countriesShortlist.length).toBeLessThan(pkg.countries.length);
  });

  it('should export cities shortlist', () => {
    expect(pkg.citiesShortlist).toBeInstanceOf(Array);
    expect(pkg.citiesShortlist.length).toBeGreaterThan(0);
    expect(pkg.citiesShortlist.length).toBeLessThan(pkg.cities.length);
  });

  it('should export getCitiesByCountryCode function', () => {
    expect(pkg.getCitiesByCountryCode).toBeInstanceOf(Function);
  });

  it('getCitiesByCountryCode should return cities for valid country code (full mode)', () => {
    const usCities = pkg.getCitiesByCountryCode('US');
    expect(usCities).toBeInstanceOf(Array);
    expect(usCities.length).toBeGreaterThan(0);
  });

  it('getCitiesByCountryCode should return cities for valid country code (short mode)', () => {
    const usCitiesShort = pkg.getCitiesByCountryCode('US', true);
    expect(usCitiesShort).toBeInstanceOf(Array);
    expect(usCitiesShort.length).toBeGreaterThan(0);
  });

  it('getCitiesByCountryCode short mode should return fewer cities than full mode', () => {
    const usCitiesFull = pkg.getCitiesByCountryCode('US');
    const usCitiesShort = pkg.getCitiesByCountryCode('US', true);
    expect(usCitiesShort.length).toBeLessThanOrEqual(usCitiesFull.length);
  });

  it('getCitiesByCountryCode short mode should return cities from shortlist', () => {
    const usCitiesShort = pkg.getCitiesByCountryCode('US', true);
    const shortlistCountryCodes = new Set(pkg.countriesShortlist.map(c => c.Alpha2Code));
    
    usCitiesShort.forEach(city => {
      expect(shortlistCountryCodes).toContain(city.countryCode);
    });
  });
});
