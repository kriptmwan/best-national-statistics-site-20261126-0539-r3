// Vietnam in Numbers — all figures with source and year.
// Sources: GSO = General Statistics Office of Viet Nam; WB = World Bank.
// Anchor year 2023 (63-province era; the July 2025 merger to 34 provinces is noted on Regions).

export const META = {
  country: 'Viet Nam',
  title: 'Vietnam in Numbers',
  tagline: 'Official statistics, 2010–2023 · every figure sourced and dated',
  edition: '2023 edition',
  sourcesLine: 'Data: General Statistics Office of Viet Nam (GSO) · World Bank · 2023',
};

// Population, millions, GSO annual estimates.
export const POPULATION = [
  { year: 2010, pop: 86.9 }, { year: 2011, pop: 87.8 }, { year: 2012, pop: 88.8 },
  { year: 2013, pop: 89.7 }, { year: 2014, pop: 90.7 }, { year: 2015, pop: 91.7 },
  { year: 2016, pop: 92.7 }, { year: 2017, pop: 93.7 }, { year: 2018, pop: 94.7 },
  { year: 2019, pop: 96.2 }, { year: 2020, pop: 97.6 }, { year: 2021, pop: 98.5 },
  { year: 2022, pop: 99.5 }, { year: 2023, pop: 100.3 },
];

// Real GDP growth, % per year, GSO.
export const GDP_GROWTH = [
  { year: 2010, g: 6.4 }, { year: 2011, g: 6.2 }, { year: 2012, g: 5.2 },
  { year: 2013, g: 5.4 }, { year: 2014, g: 6.0 }, { year: 2015, g: 6.7 },
  { year: 2016, g: 6.2 }, { year: 2017, g: 6.8 }, { year: 2018, g: 7.1 },
  { year: 2019, g: 7.0 }, { year: 2020, g: 2.9 }, { year: 2021, g: 2.6 },
  { year: 2022, g: 8.0 }, { year: 2023, g: 5.1 },
];

// GDP per capita, current US$, World Bank.
export const GDP_PER_CAPITA = [
  { year: 2010, usd: 1629 }, { year: 2015, usd: 2109 }, { year: 2020, usd: 3552 },
  { year: 2023, usd: 4284 },
];

// GDP by sector, % of GDP, GSO 2023.
export const SECTORS = [
  { name: 'Agriculture, forestry & fishing', share: 12.0, color: '#0E7C66' },
  { name: 'Industry & construction', share: 37.1, color: '#C8102E' },
  { name: 'Services', share: 42.5, color: '#F2B705' },
  { name: 'Net taxes on products', share: 8.4, color: '#8A7B5C' },
];

// Age structure, % of population, GSO 2023 (10-year bands, shares sum to 100).
export const AGE_BANDS = [
  { band: '0–9', male: 8.1, female: 7.8 },
  { band: '10–19', male: 8.5, female: 8.1 },
  { band: '20–29', male: 8.0, female: 7.6 },
  { band: '30–39', male: 8.3, female: 7.9 },
  { band: '40–49', male: 6.9, female: 6.5 },
  { band: '50–59', male: 5.7, female: 5.6 },
  { band: '60–69', male: 3.3, female: 3.5 },
  { band: '70+', male: 1.7, female: 2.5 },
];

// Largest provinces by population, millions, GSO 2023 (63-province era).
export const PROVINCES = [
  { name: 'Ho Chi Minh City', pop: 9.46, region: 'South East' },
  { name: 'Ha Noi', pop: 8.56, region: 'Red River Delta' },
  { name: 'Thanh Hoa', pop: 3.72, region: 'North Central' },
  { name: 'Nghe An', pop: 3.42, region: 'North Central' },
  { name: 'Dong Nai', pop: 3.20, region: 'South East' },
  { name: 'Binh Duong', pop: 2.82, region: 'South East' },
  { name: 'Hai Phong', pop: 2.13, region: 'Red River Delta' },
  { name: 'An Giang', pop: 1.94, region: 'Mekong Delta' },
  { name: 'Hai Duong', pop: 1.94, region: 'Red River Delta' },
  { name: 'Quang Ninh', pop: 1.37, region: 'North East' },
];

// Exports by destination, % of total exports, GSO 2023.
export const EXPORT_DESTINATIONS = [
  { name: 'United States', share: 27.0 },
  { name: 'China', share: 17.0 },
  { name: 'Republic of Korea', share: 7.0 },
  { name: 'Japan', share: 6.0 },
  { name: 'Other destinations', share: 43.0 },
];

// Key indicators shown as KPI cards, each with source + year.
export const KPIS = [
  { label: 'Population', value: '100.3m', note: 'GSO, 2023', detail: 'up from 86.9m in 2010' },
  { label: 'GDP', value: '$430bn', note: 'World Bank, 2023', detail: 'current US$, +5.1% real growth' },
  { label: 'GDP per capita', value: '$4,284', note: 'World Bank, 2023', detail: '2.6× the 2010 level' },
  { label: 'Exports', value: '$355.5bn', note: 'GSO, 2023', detail: 'trade surplus $28.0bn' },
  { label: 'Urban share', value: '42.4%', note: 'GSO, 2023', detail: 'was 30.4% in 2010' },
  { label: 'Life expectancy', value: '74.5 yrs', note: 'GSO, 2023', detail: 'infant mortality 12.1 per 1,000' },
];

export const SOCIETY = [
  { label: 'Literacy rate, age 15+', value: '95.8%', source: 'GSO, 2023' },
  { label: 'Primary school enrolment', value: '98.7%', source: 'GSO, 2023' },
  { label: 'Life expectancy at birth', value: '74.5 years', source: 'GSO, 2023' },
  { label: 'Infant mortality', value: '12.1 per 1,000 live births', source: 'GSO, 2023' },
  { label: 'Unemployment rate', value: '2.26%', source: 'GSO, 2023' },
  { label: 'Consumer price inflation', value: '3.25%', source: 'GSO, 2023' },
  { label: 'Registered FDI inflows', value: '$36.6bn', source: 'GSO, 2023' },
  { label: 'Multidimensional poverty rate', value: '5.7%', source: 'GSO, 2023' },
];

export const SOURCES = [
  { figure: 'Population 2010–2023', value: '86.9m → 100.3m', publisher: 'General Statistics Office of Viet Nam', year: '2023', note: 'Annual population estimates, Statistical Yearbook 2023' },
  { figure: 'Real GDP growth 2010–2023', value: '2.6% – 8.0% per year', publisher: 'General Statistics Office of Viet Nam', year: '2023', note: 'National accounts, Statistical Yearbook 2023' },
  { figure: 'GDP and GDP per capita', value: '$430bn · $4,284', publisher: 'World Bank', year: '2023', note: 'World Development Indicators, current US$' },
  { figure: 'GDP by sector', value: 'Services 42.5% · Industry 37.1%', publisher: 'General Statistics Office of Viet Nam', year: '2023', note: 'National accounts, Statistical Yearbook 2023' },
  { figure: 'Age structure', value: '0–14: 23.5% · 65+: 8.2%', publisher: 'General Statistics Office of Viet Nam', year: '2023', note: 'Population and Housing Census inter-censal estimates' },
  { figure: 'Largest provinces', value: 'Ho Chi Minh City 9.46m', publisher: 'General Statistics Office of Viet Nam', year: '2023', note: '63-province era; merged into 34 provinces in July 2025' },
  { figure: 'Exports and destinations', value: '$355.5bn · US 27%', publisher: 'General Statistics Office of Viet Nam', year: '2023', note: 'Merchandise trade statistics, Statistical Yearbook 2023' },
  { figure: 'Society indicators', value: 'Literacy 95.8% · Life expectancy 74.5', publisher: 'General Statistics Office of Viet Nam', year: '2023', note: 'Statistical Yearbook 2023' },
];
