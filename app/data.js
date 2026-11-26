// NusaStat data — published national statistics for Indonesia.
// Every figure carries its source and reference year. Figures are the
// latest complete-year values published by Statistics Indonesia (BPS),
// the World Bank and the United Nations, as of late 2025. Amounts in
// rupiah use the 2024 average rate of about Rp 15,850 per US dollar.

export const META = {
  country: "Indonesia",
  countryCode: "IDN",
  updated: "November 2026",
  currencyNote: "Rp figures use the 2024 average rate of about Rp 15,850 per US$.",
};

// Headline indicators shown on the overview page.
export const HEADLINES = [
  { id: "population", label: "Population", value: "283.5m", detail: "4th largest in the world", source: "UN World Population Prospects 2024", year: 2024, page: "people" },
  { id: "gdp", label: "GDP (nominal)", value: "US$1.40tr", detail: "Rp 22,139 trillion", source: "World Bank / BPS", year: 2024, page: "economy" },
  { id: "growth", label: "GDP growth", value: "5.03%", detail: "real, year on year", source: "BPS national accounts", year: 2024, page: "economy" },
  { id: "gdp-per-capita", label: "GDP per capita", value: "US$4,958", detail: "Rp 78.6 million", source: "World Bank", year: 2024, page: "economy" },
  { id: "inflation", label: "Inflation (CPI)", value: "1.57%", detail: "December, year on year", source: "BPS consumer prices", year: 2024, page: "economy" },
  { id: "unemployment", label: "Unemployment rate", value: "4.76%", detail: "August labour force survey", source: "BPS Sakernas", year: 2024, page: "labour" },
  { id: "poverty", label: "Poverty rate", value: "8.57%", detail: "national poverty line", source: "BPS", year: 2024, page: "people" },
  { id: "life-expectancy", label: "Life expectancy", value: "71.3 yrs", detail: "at birth", source: "World Bank", year: 2023, page: "people" },
];

// Annual series, oldest to newest. Values are the published figures.
export const SERIES = {
  gdpGrowth: {
    title: "Real GDP growth",
    unit: "% per year",
    source: "BPS, national accounts",
    years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
    values: [4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.7, 5.31, 5.05, 5.03],
    note: "2020 is the pandemic contraction; growth has held at about 5% since 2022.",
  },
  population: {
    title: "Population",
    unit: "million people",
    source: "BPS, mid-year estimates; 2020 census",
    years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
    values: [255.6, 258.7, 261.9, 265.0, 268.1, 270.2, 272.7, 275.8, 278.7, 281.6],
    note: "Mid-year estimates. The 2020 census counted 270.2 million people.",
  },
  inflation: {
    title: "Consumer price inflation",
    unit: "% per year (December, yoy)",
    source: "BPS, consumer price index",
    years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
    values: [3.35, 3.02, 3.61, 3.13, 2.72, 1.68, 1.87, 5.51, 2.61, 1.57],
    note: "Inflation peaked at 5.51% in 2022, then fell back inside Bank Indonesia's 1.5–3.5% target band.",
  },
  unemployment: {
    title: "Unemployment rate",
    unit: "% of labour force (August)",
    source: "BPS, Sakernas labour force survey",
    years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
    values: [6.18, 5.61, 5.5, 5.34, 5.28, 7.07, 6.49, 5.86, 5.32, 4.76],
    note: "The August 2024 rate of 4.76% is the lowest in the series.",
  },
  poverty: {
    title: "Poverty rate",
    unit: "% of population (March)",
    source: "BPS, Susenas",
    years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
    values: [11.22, 10.86, 10.64, 9.82, 9.41, 9.78, 10.14, 9.54, 9.36, 9.03],
    note: "Measured against the national poverty line. The September 2024 reading was 8.57%.",
  },
};

// Value-added shares of GDP, 2024 (OECD Economic Surveys: Indonesia 2024).
export const SECTORS = [
  { name: "Services", share: 44.8 },
  { name: "Industry incl. construction", share: 42.1 },
  { name: "Agriculture, forestry & fishing", share: 13.1 },
];

// Age structure, 2024 (World Bank, WDI).
export const AGE_GROUPS = [
  { name: "Aged 0–14", share: 24.6 },
  { name: "Aged 15–64", share: 68.1 },
  { name: "Aged 65+", share: 7.3 },
];

// Largest provinces by population, mid-2024 estimates (BPS).
export const PROVINCES = [
  { name: "West Java", population: 49.9, capital: "Bandung", share: 17.7 },
  { name: "East Java", population: 41.8, capital: "Surabaya", share: 14.8 },
  { name: "Central Java", population: 37.9, capital: "Semarang", share: 13.5 },
  { name: "North Sumatra", population: 15.6, capital: "Medan", share: 5.5 },
  { name: "Banten", population: 12.4, capital: "Serang", share: 4.4 },
  { name: "Jakarta", population: 10.6, capital: "Jakarta", share: 3.8 },
  { name: "South Sulawesi", population: 9.4, capital: "Makassar", share: 3.3 },
  { name: "Lampung", population: 9.4, capital: "Bandar Lampung", share: 3.3 },
  { name: "South Sumatra", population: 8.9, capital: "Palembang", share: 3.2 },
  { name: "West Sumatra", population: 6.0, capital: "Padang", share: 2.1 },
];

// Trade, 2024 (BPS).
export const TRADE = {
  exports: 264.7,
  imports: 233.7,
  surplus: 31.0,
  unit: "US$ billion",
  source: "BPS, foreign trade statistics",
  year: 2024,
  note: "Exports of US$264.7bn against imports of US$233.7bn left a US$31.0bn surplus.",
};

// Labour market, August 2024 (BPS Sakernas).
export const LABOUR = {
  labourForce: 147.1,
  employed: 140.1,
  unemployed: 7.0,
  informalShare: 59.2,
  averageWage: "Rp 3.42m / month",
  wageNote: "Average monthly wage of employees, August 2025 (BPS).",
  source: "BPS, Sakernas",
  year: 2024,
};

// Latest statistical releases (BPS publication schedule).
export const RELEASES = [
  { date: "5 Feb 2025", title: "National accounts, full year 2024", detail: "GDP grew 5.03% in 2024; Rp 22,139 trillion." },
  { date: "2 Jan 2025", title: "Consumer prices, December 2024", detail: "Inflation 1.57% year on year." },
  { date: "15 Jan 2025", title: "Poverty, September 2024", detail: "8.57% of the population below the national line." },
  { date: "5 Nov 2024", title: "Labour force, August 2024", detail: "Unemployment 4.76%; labour force 147.1 million." },
];

// Every indicator on the site, for the search box.
export const INDICATOR_INDEX = [
  { term: "Population 283.5 million", page: "people", section: "Population" },
  { term: "GDP US$1.40 trillion 2024", page: "economy", section: "Economy" },
  { term: "GDP growth 5.03 percent", page: "economy", section: "Economy" },
  { term: "GDP per capita US$4,958", page: "economy", section: "Economy" },
  { term: "Inflation 1.57 percent CPI", page: "economy", section: "Economy" },
  { term: "Unemployment 4.76 percent", page: "labour", section: "Labour market" },
  { term: "Poverty rate 8.57 percent", page: "people", section: "People" },
  { term: "Life expectancy 71.3 years", page: "people", section: "People" },
  { term: "Exports US$264.7 billion", page: "economy", section: "Economy" },
  { term: "Imports US$233.7 billion", page: "economy", section: "Economy" },
  { term: "Labour force 147.1 million", page: "labour", section: "Labour market" },
  { term: "Provinces West Java East Java Central Java", page: "regions", section: "Provinces" },
  { term: "Age structure 0-14 15-64 65+", page: "people", section: "People" },
  { term: "Urban population 58.8 percent", page: "people", section: "People" },
  { term: "Fertility rate 2.1", page: "people", section: "People" },
];
