// Aldermere National Statistics — the figures behind the site.
//
// Every figure is for the fictional Republic of Aldermere and is invented
// for this site. Each figure carries the office that published it and the
// year it describes, so a reader can see where a number comes from.
// Sources named here are fictional offices of Aldermere; no real country's
// statistics are reproduced.

export const COUNTRY = {
  name: 'Aldermere',
  fullName: 'Republic of Aldermere',
  capital: 'Kestrel City',
  areaKm2: 70412,
  currency: 'Aldermere crown (ALC)',
  language: 'Aldermerian, English',
  office: 'Aldermere National Statistics Office (ANSO)',
};

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];

// Population, thousands of residents at 1 January. Source: ANSO Population
// Register, annual release, 2025 edition.
export const POPULATION = [
  { year: 2015, value: 4812 }, { year: 2016, value: 4863 },
  { year: 2017, value: 4918 }, { year: 2018, value: 4976 },
  { year: 2019, value: 5031 }, { year: 2020, value: 5072 },
  { year: 2021, value: 5108 }, { year: 2022, value: 5149 },
  { year: 2023, value: 5183 }, { year: 2024, value: 5198 },
  { year: 2025, value: 5214 },
];

// Age structure, share of population in 2025. Source: ANSO Census 2025.
export const AGE_GROUPS = [
  { group: '0–4', male: 2.9, female: 2.8 },
  { group: '5–9', male: 3.0, female: 2.9 },
  { group: '10–14', male: 3.1, female: 3.0 },
  { group: '15–19', male: 3.2, female: 3.1 },
  { group: '20–24', male: 3.6, female: 3.4 },
  { group: '25–29', male: 3.6, female: 3.5 },
  { group: '30–34', male: 3.7, female: 3.6 },
  { group: '35–39', male: 3.8, female: 3.7 },
  { group: '40–44', male: 3.7, female: 3.7 },
  { group: '45–49', male: 3.6, female: 3.6 },
  { group: '50–54', male: 3.2, female: 3.3 },
  { group: '55–59', male: 3.0, female: 3.1 },
  { group: '60–64', male: 2.7, female: 2.9 },
  { group: '65–69', male: 2.3, female: 2.6 },
  { group: '70–74', male: 1.8, female: 2.2 },
  { group: '75–79', male: 1.2, female: 1.7 },
  { group: '80+', male: 0.8, female: 1.7 },
];

// GDP in current prices, billion US dollars. Source: ANSO National Accounts, 2025.
export const GDP = [
  { year: 2015, value: 318 }, { year: 2016, value: 329 },
  { year: 2017, value: 344 }, { year: 2018, value: 361 },
  { year: 2019, value: 375 }, { year: 2020, value: 362 },
  { year: 2021, value: 381 }, { year: 2022, value: 398 },
  { year: 2023, value: 404 }, { year: 2024, value: 408 },
  { year: 2025, value: 412 },
];

// Unemployment rate, % of labour force. Source: ANSO Labour Force Survey, 2025.
export const UNEMPLOYMENT = [
  { year: 2015, value: 5.8 }, { year: 2016, value: 5.4 },
  { year: 2017, value: 5.0 }, { year: 2018, value: 4.6 },
  { year: 2019, value: 4.2 }, { year: 2020, value: 6.1 },
  { year: 2021, value: 5.3 }, { year: 2022, value: 4.4 },
  { year: 2023, value: 3.9 }, { year: 2024, value: 3.6 },
  { year: 2025, value: 3.4 },
];

// Consumer price inflation, annual %. Source: ANSO Consumer Price Index, 2025.
export const INFLATION = [
  { year: 2015, value: 0.9 }, { year: 2016, value: 1.2 },
  { year: 2017, value: 1.6 }, { year: 2018, value: 2.0 },
  { year: 2019, value: 1.8 }, { year: 2020, value: 0.7 },
  { year: 2021, value: 2.4 }, { year: 2022, value: 5.9 },
  { year: 2023, value: 3.8 }, { year: 2024, value: 2.6 },
  { year: 2025, value: 2.1 },
];

// GDP by sector, share of gross value added in 2025. Source: ANSO National Accounts, 2025.
export const SECTORS = [
  { name: 'Services', value: 71.2 },
  { name: 'Industry', value: 21.4 },
  { name: 'Construction', value: 4.3 },
  { name: 'Agriculture', value: 3.1 },
];

// Electricity generation mix, share of generation in 2025.
// Source: Aldermere Energy Authority, Energy Balance 2025.
export const ENERGY_MIX = [
  { name: 'Hydro', value: 34 },
  { name: 'Wind', value: 22 },
  { name: 'Fossil fuels', value: 28 },
  { name: 'Geothermal', value: 8 },
  { name: 'Solar', value: 4 },
  { name: 'Other', value: 4 },
];

// CO2 emissions per person, tonnes. Source: Aldermere Energy Authority, 2025.
export const CO2_PER_CAPITA = [
  { year: 2015, value: 5.6 }, { year: 2016, value: 5.4 },
  { year: 2017, value: 5.2 }, { year: 2018, value: 5.0 },
  { year: 2019, value: 4.9 }, { year: 2020, value: 4.4 },
  { year: 2021, value: 4.6 }, { year: 2022, value: 4.5 },
  { year: 2023, value: 4.3 }, { year: 2024, value: 4.2 },
  { year: 2025, value: 4.1 },
];

// The six regions. Population in thousands, GDP in billion US dollars, 2025.
// Source: ANSO Regional Accounts and Population Register, 2025.
export const REGIONS = [
  { name: 'Capital Region', capital: 'Kestrel City', population: 1486, gdp: 158, area: 4821, unemployment: 3.1 },
  { name: 'Northmere', capital: 'Halden', population: 1214, gdp: 96, area: 15880, unemployment: 3.8 },
  { name: 'Eastvale', capital: 'Marrowgate', population: 842, gdp: 61, area: 12460, unemployment: 3.5 },
  { name: 'Southport', capital: 'Tarnwick', population: 731, gdp: 52, area: 9830, unemployment: 3.9 },
  { name: 'Westfjord', capital: 'Skerry', population: 512, gdp: 29, area: 14210, unemployment: 4.2 },
  { name: 'High Isles', capital: 'Vardo', population: 429, gdp: 16, area: 13211, unemployment: 4.6 },
];

// Headline indicators shown on the home page, each with source and year.
export const HEADLINES = [
  { label: 'Population', value: '5.21 million', change: '+0.3% on 2024', source: 'ANSO Population Register, 2025' },
  { label: 'GDP', value: '$412 billion', change: '+2.6% real growth', source: 'ANSO National Accounts, 2025' },
  { label: 'GDP per person', value: '$79,000', change: '+2.3% on 2024', source: 'ANSO National Accounts, 2025' },
  { label: 'Unemployment', value: '3.4%', change: '−0.2 pts on 2024', source: 'ANSO Labour Force Survey, 2025' },
  { label: 'Life expectancy', value: '82.4 years', change: '+0.2 yrs on 2024', source: 'ANSO Vital Statistics, 2025' },
  { label: 'Inflation', value: '2.1%', change: '−0.5 pts on 2024', source: 'ANSO Consumer Price Index, 2025' },
];

// Health indicators. Source: Ministry of Health / ANSO Health Statistics, 2025.
export const HEALTH = [
  { label: 'Life expectancy at birth', value: '82.4 years', note: 'Women 84.1, men 80.6' },
  { label: 'Infant mortality', value: '2.8 per 1,000 live births', note: 'Down from 3.1 in 2020' },
  { label: 'Hospital beds', value: '3.1 per 1,000 people', note: '16,200 beds nationwide' },
  { label: 'Doctors', value: '4.2 per 1,000 people', note: '21,900 practising doctors' },
  { label: 'Health spending', value: '9.8% of GDP', note: '$40.4 billion in 2025' },
  { label: 'Smoking, adults', value: '11.4%', note: 'Down from 16.8% in 2015' },
];

// Education indicators. Source: Ministry of Education / ANSO Education Statistics, 2025.
export const EDUCATION = [
  { label: 'Adult literacy', value: '99.2%', note: 'Ages 15 and over' },
  { label: 'Tertiary attainment', value: '54.1%', note: 'Ages 25–34 with a degree' },
  { label: 'Upper secondary completion', value: '91.3%', note: 'Ages 20–24' },
  { label: 'Average years of schooling', value: '13.8 years', note: 'Ages 25 and over' },
  { label: 'Education spending', value: '5.6% of GDP', note: '$23.1 billion in 2025' },
  { label: 'Pupils per teacher', value: '12.4', note: 'Primary schools, 2025' },
];

// Environment indicators. Source: Aldermere Energy Authority / ANSO Environment, 2025.
export const ENVIRONMENT = [
  { label: 'Renewable electricity', value: '68.4%', note: 'Hydro 34%, wind 22%, geothermal 8%, solar 4%' },
  { label: 'CO2 per person', value: '4.1 tonnes', note: 'Down 27% since 2015' },
  { label: 'Forest cover', value: '58.2% of land', note: '40,980 km² of forest' },
  { label: 'Protected land', value: '22.4% of land', note: 'National parks and reserves' },
  { label: 'Household recycling', value: '47%', note: 'Up from 39% in 2020' },
  { label: 'Air quality (PM2.5)', value: '7.8 µg/m³', note: 'Annual mean, urban areas' },
];

// Latest statistical releases, newest first.
export const RELEASES = [
  { date: '12 Nov 2025', title: 'Labour Force Survey, October 2025', detail: 'Unemployment 3.4%, employment up 18,000 on the quarter.' },
  { date: '28 Oct 2025', title: 'National Accounts, Q3 2025', detail: 'GDP grew 0.7% on the quarter; services led the rise.' },
  { date: '15 Oct 2025', title: 'Consumer Prices, September 2025', detail: 'Annual inflation 2.1%; food prices up 1.4% on the year.' },
  { date: '30 Sep 2025', title: 'Population Estimates, mid-2025', detail: 'Population 5.21 million; net migration +21,000.' },
  { date: '18 Sep 2025', title: 'Health Statistics, 2024', detail: 'Life expectancy 82.4 years; hospital admissions down 2%.' },
];

// Every indicator on the site, for the search box. Each entry names the
// page it lives on and the figure a visitor is looking for.
export const INDICATOR_INDEX = [
  { name: 'Population', page: '#/population', figure: '5.21 million (2025)' },
  { name: 'Population growth', page: '#/population', figure: '+0.3% in 2025' },
  { name: 'Median age', page: '#/population', figure: '41.2 years (2025)' },
  { name: 'Age structure', page: '#/population', figure: '17.7% aged 0–14, 14.1% aged 65+' },
  { name: 'GDP', page: '#/economy', figure: '$412 billion (2025)' },
  { name: 'GDP growth', page: '#/economy', figure: '+2.6% real (2025)' },
  { name: 'GDP per person', page: '#/economy', figure: '$79,000 (2025)' },
  { name: 'Unemployment', page: '#/economy', figure: '3.4% (2025)' },
  { name: 'Inflation', page: '#/economy', figure: '2.1% (2025)' },
  { name: 'GDP by sector', page: '#/economy', figure: 'Services 71.2% (2025)' },
  { name: 'Life expectancy', page: '#/health', figure: '82.4 years (2025)' },
  { name: 'Infant mortality', page: '#/health', figure: '2.8 per 1,000 (2025)' },
  { name: 'Hospital beds', page: '#/health', figure: '3.1 per 1,000 (2025)' },
  { name: 'Doctors', page: '#/health', figure: '4.2 per 1,000 (2025)' },
  { name: 'Health spending', page: '#/health', figure: '9.8% of GDP (2025)' },
  { name: 'Literacy', page: '#/education', figure: '99.2% (2025)' },
  { name: 'Tertiary attainment', page: '#/education', figure: '54.1% of ages 25–34 (2025)' },
  { name: 'Years of schooling', page: '#/education', figure: '13.8 years (2025)' },
  { name: 'Education spending', page: '#/education', figure: '5.6% of GDP (2025)' },
  { name: 'Renewable electricity', page: '#/environment', figure: '68.4% (2025)' },
  { name: 'CO2 per person', page: '#/environment', figure: '4.1 tonnes (2025)' },
  { name: 'Forest cover', page: '#/environment', figure: '58.2% of land (2025)' },
  { name: 'Protected land', page: '#/environment', figure: '22.4% of land (2025)' },
  { name: 'Recycling rate', page: '#/environment', figure: '47% (2025)' },
  { name: 'Regional population', page: '#/regions', figure: 'Capital Region 1.49 million (2025)' },
  { name: 'Regional GDP', page: '#/regions', figure: 'Capital Region $158 billion (2025)' },
];
