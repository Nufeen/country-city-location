import { describe, it, expect } from 'vitest';
import { 
    getCountries, 
    getCities, 
    getCountriesShortlist, 
    getCitiesShortlist, 
    getCitiesByCountryCode,
    countries,
    cities,
    countriesShortlist,
    citiesShortlist
} from '../index.js';

describe('Package Exports - Lazy Loading', () => {
  it('getCountries should return array', async () => {
    const result = await getCountries();
    expect(result).toBeInstanceOf(Array);
    expect(result.length).toBeGreaterThan(0);
  });

  it('getCities should return array', async () => {
    const result = await getCities();
    expect(result).toBeInstanceOf(Array);
    expect(result.length).toBeGreaterThan(0);
  });

  it('getCountriesShortlist should return array', async () => {
    const result = await getCountriesShortlist();
    expect(result).toBeInstanceOf(Array);
    expect(result.length).toBeGreaterThan(0);
  });

  it('getCitiesShortlist should return array', async () => {
    const result = await getCitiesShortlist();
    expect(result).toBeInstanceOf(Array);
    expect(result.length).toBeGreaterThan(0);
  });

  it('getCitiesByCountryCode should return cities (full mode)', async () => {
    const usCities = await getCitiesByCountryCode('US');
    expect(usCities).toBeInstanceOf(Array);
    expect(usCities.length).toBeGreaterThan(0);
  });

  it('getCitiesByCountryCode should return cities (short mode)', async () => {
    const usCitiesShort = await getCitiesByCountryCode('US', true);
    expect(usCitiesShort).toBeInstanceOf(Array);
    expect(usCitiesShort.length).toBeGreaterThan(0);
  });

  it('getCitiesByCountryCode short mode should return fewer cities', async () => {
    const usCitiesFull = await getCitiesByCountryCode('US');
    const usCitiesShort = await getCitiesByCountryCode('US', true);
    expect(usCitiesShort.length).toBeLessThanOrEqual(usCitiesFull.length);
  });

  it('direct export countries should be array', () => {
    expect(countries).toBeInstanceOf(Array);
  });

  it('direct export cities should be array', () => {
    expect(cities).toBeInstanceOf(Array);
  });

  it('direct export countriesShortlist should be array', () => {
    expect(countriesShortlist).toBeInstanceOf(Array);
  });

  it('direct export citiesShortlist should be array', () => {
    expect(citiesShortlist).toBeInstanceOf(Array);
  });
});
