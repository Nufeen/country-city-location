let _countries = null;
let _cities = null;
let _countriesShortlist = null;
let _citiesShortlist = null;

export const getCountries = async () => {
    if (!_countries) {
        _countries = (await import('./country.json')).default;
    }
    return _countries;
};

export const getCities = async () => {
    if (!_cities) {
        _cities = (await import('./cities.json')).default;
    }
    return _cities;
};

export const getCountriesShortlist = async () => {
    if (!_countriesShortlist) {
        _countriesShortlist = (await import('./country-shortlist.json')).default;
    }
    return _countriesShortlist;
};

export const getCitiesShortlist = async () => {
    if (!_citiesShortlist) {
        _citiesShortlist = (await import('./cities-shortlist.json')).default;
    }
    return _citiesShortlist;
};

export const getCitiesByCountryCode = async (countryCode, short = false) => {
    const sourceCities = short ? await getCitiesShortlist() : await getCities();
    return sourceCities.filter(city => 
        city.countryCode.toLowerCase() === countryCode.toLowerCase()
    );
};

// Re-export JSON modules for direct imports
export { default as countries } from './country.json' assert { type: 'json' };
export { default as cities } from './cities.json' assert { type: 'json' };
export { default as countriesShortlist } from './country-shortlist.json' assert { type: 'json' };
export { default as citiesShortlist } from './cities-shortlist.json' assert { type: 'json' };
