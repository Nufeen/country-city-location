const allcountries =  require('country-city-location/country')
const allCities =  require('country-city-location/cities')
const countriesShortlist =  require('country-city-location/country-shortlist')
const citiesShortlist =  require('country-city-location/cities-shortlist')

const getCountries = () =>{
    return allcountries
}

const getcities = () =>{
    return allCities
}

const getCitiesByCountryCode = (countryCode, short = false) =>{
    const sourceCities = short ? citiesShortlist : cities;
    return sourceCities.filter(city => city.countryCode.toLowerCase() === countryCode.toLowerCase())
}

const countries = getCountries()
const cities = getcities()

module.exports.countries = countries;
module.exports.cities = cities;
module.exports.countriesShortlist = countriesShortlist;
module.exports.citiesShortlist = citiesShortlist;
module.exports.getCitiesByCountryCode = getCitiesByCountryCode;

