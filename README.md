# country-city-location

> [!NOTE]
> This fork is made for goals of:
>
> - getting shorter lists of countries and cities
> - compatability with city timezone data lib
> - dynamic imports for better performance in SPA

[![npm](https://img.shields.io/npm/v/country-city-location)](https://www.npmjs.com/package/country-city-location)
[![npm](https://img.shields.io/npm/l/country-city-location)]()
[![npm](https://img.shields.io/npm/dw/country-city-location)](https://www.npmjs.com/package/country-city-location)

A very usefull package for getting country name, country code, longitude, latitude. Get all cities of a country by country code.

### Why should you use `country-city-location`?

- Easy to use
- No api request
- Offline use
- Lazy loading for better performance
- Shortlist versions for common use cases
- Compatible with `city-timezones` package

## Getting Started

### Installation

```bash
npm install --save country-city-location
```

## Usage

### ES Modules (Recommended for SPA)

```javascript
import {
  countries,
  cities,
  countriesShortlist,
  citiesShortlist,
  getCitiesByCountryCode,
  getCountries,
  getCities,
  getCountriesShortlist,
  getCitiesShortlist,
} from "country-city-location";
```

### CommonJS

```javascript
const {
  countries,
  cities,
  countriesShortlist,
  citiesShortlist,
  getCitiesByCountryCode,
} = require("country-city-location");
```

### Direct JSON Imports

```javascript
import countries from "country-city-location/country.json";
import cities from "country-city-location/cities.json";
import countriesShortlist from "country-city-location/country-shortlist.json";
import citiesShortlist from "country-city-location/cities-shortlist.json";
```

---

## API Reference

### `countries`

Get all country name and country code in array (250 countries)

```javascript
console.log(countries);
// or
const countries = await getCountries();
```

<details>
<summary>Response example</summary>

```javascript
[
  {
    Name: "United States of America",
    Alpha2Code: "US",
    Alpha3Code: "USA",
    NativeName: "United States",
    Region: "Americas",
    SubRegion: "Northern America",
    Latitude: "38",
    Longitude: "-97",
    Area: 9629091,
    NumericCode: 840,
    NativeLanguage: "eng",
    CurrencyCode: "USD",
    CurrencyName: "United States dollar",
    CurrencySymbol: "$",
    Flag: "https://...",
    FlagPng: "https://...",
  },
];
```

</details>

---

### `cities`

Get all cities with country code, longitude and latitude (12,959 cities)

```javascript
console.log(cities);
// or
const cities = await getCities();
```

<details>
<summary>Response example</summary>

```javascript
[
  {
    name: "Sant Julia de Loria",
    lat: "42.46372",
    lng: "1.49129",
    country: "Andorra",
    countryCode: "AD",
  },
];
```

</details>

---

### `countriesShortlist`

Get filtered list of countries with large populations (154 countries)

```javascript
console.log(countriesShortlist);
// or
const countriesShortlist = await getCountriesShortlist();
```

**Use case:** When you need only major countries for dropdowns, filters, or analytics.

---

### `citiesShortlist`

Get filtered list of cities (7,202 cities) that:

- Belong to countries in `countriesShortlist`
- Have matching entries in `city-timezones` package

```javascript
console.log(citiesShortlist);
// or
const citiesShortlist = await getCitiesShortlist();
```

**Use case:** When you need timezone-compatible cities for scheduling, events, or location pickers.

---

### `getCitiesByCountryCode(countryCode, short?)`

Get all cities for a specific country by its ISO2 country code.

**Parameters:**

- `countryCode` (string): ISO2 country code (e.g., 'US', 'GB', 'DE')
- `short` (boolean, optional): If `true`, returns cities from shortlist only. Default: `false`

**Returns:** Array of cities

```javascript
// Full list - all cities for country
const usCities = getCitiesByCountryCode("US");
// or
const usCities = await getCitiesByCountryCode("US");

// Short list - only cities from shortlist
const usCitiesShort = getCitiesByCountryCode("US", true);
// or
const usCitiesShort = await getCitiesByCountryCode("US", true);
```

<details>
<summary>Response example</summary>

```javascript
[
  {
    name: "Renton",
    lat: "47.4758",
    lng: "-122.1905",
    country: "United States",
    countryCode: "US",
  },
];
```

</details>

---

## Data Comparison

| Export               | Count  | Description                   |
| -------------------- | ------ | ----------------------------- |
| `countries`          | 250    | All countries                 |
| `countriesShortlist` | 154    | Countries with population ≥1M |
| `cities`             | 12,959 | All cities                    |
| `citiesShortlist`    | 7,202  | Cities with timezone data     |

---

## Integration with city-timezones

This package is compatible with [`city-timezones`](https://www.npmjs.com/package/city-timezones):

```javascript
import { citiesShortlist } from "country-city-location";
import cityTimezones from "city-timezones";

// All cities in shortlist have matching timezone data
citiesShortlist.forEach((city) => {
  const tzData = cityTimezones.lookupViaCity(city.name, city.countryCode);
  if (tzData.length > 0) {
    console.log(`${city.name}: ${tzData[0].timezone}`);
  }
});
```

---

## Lazy Loading

For better performance in Single Page Applications, use async functions:

```javascript
// Data is loaded only when requested
const countries = await getCountries();
const cities = await getCities();
const countriesShortlist = await getCountriesShortlist();
const citiesShortlist = await getCitiesShortlist();
```

Direct imports are also available for bundlers that support tree-shaking:

```javascript
import countries from "country-city-location/country.json";
import citiesShortlist from "country-city-location/cities-shortlist.json";
```
