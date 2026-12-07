import { STATE_INCOME_TAX } from './stateIncomeTax2026.js'

// State names, and each state's top 2026 income tax rate on wages (single
// filer). The rate is for labels only: actual tax is computed from the full
// brackets, deductions and exemptions in stateIncomeTax2026.js.
const STATE_NAMES = {
  AL: 'Alabama',
  AK: 'Alaska',
  AZ: 'Arizona',
  AR: 'Arkansas',
  CA: 'California',
  CO: 'Colorado',
  CT: 'Connecticut',
  DE: 'Delaware',
  FL: 'Florida',
  GA: 'Georgia',
  HI: 'Hawaii',
  ID: 'Idaho',
  IL: 'Illinois',
  IN: 'Indiana',
  IA: 'Iowa',
  KS: 'Kansas',
  KY: 'Kentucky',
  LA: 'Louisiana',
  ME: 'Maine',
  MD: 'Maryland',
  MA: 'Massachusetts',
  MI: 'Michigan',
  MN: 'Minnesota',
  MS: 'Mississippi',
  MO: 'Missouri',
  MT: 'Montana',
  NE: 'Nebraska',
  NV: 'Nevada',
  NH: 'New Hampshire',
  NJ: 'New Jersey',
  NM: 'New Mexico',
  NY: 'New York',
  NC: 'North Carolina',
  ND: 'North Dakota',
  OH: 'Ohio',
  OK: 'Oklahoma',
  OR: 'Oregon',
  PA: 'Pennsylvania',
  RI: 'Rhode Island',
  SC: 'South Carolina',
  SD: 'South Dakota',
  TN: 'Tennessee',
  TX: 'Texas',
  UT: 'Utah',
  VT: 'Vermont',
  VA: 'Virginia',
  WA: 'Washington',
  WV: 'West Virginia',
  WI: 'Wisconsin',
  WY: 'Wyoming',
  DC: 'Washington D.C.',
}

const topRate = (code) => {
  const b = STATE_INCOME_TAX[code]?.single.brackets || []
  return b.length ? b[b.length - 1][1] : 0
}

export const STATE_TAXES = Object.fromEntries(
  Object.entries(STATE_NAMES).map(([code, name]) => [code, { name, rate: topRate(code) }]),
)

// 2026 Federal Tax Brackets (Single), IRS Rev. Proc. 2025-32
export const FEDERAL_BRACKETS_SINGLE = [
  { min: 0,      max: 12400,  rate: 0.10 },
  { min: 12400,  max: 50400,  rate: 0.12 },
  { min: 50400,  max: 105700, rate: 0.22 },
  { min: 105700, max: 201775, rate: 0.24 },
  { min: 201775, max: 256225, rate: 0.32 },
  { min: 256225, max: 640600, rate: 0.35 },
  { min: 640600, max: Infinity, rate: 0.37 },
]

// 2026 Federal Tax Brackets (Married Filing Jointly), IRS Rev. Proc. 2025-32
export const FEDERAL_BRACKETS_MFJ = [
  { min: 0,      max: 24800,  rate: 0.10 },
  { min: 24800,  max: 100800, rate: 0.12 },
  { min: 100800, max: 211400, rate: 0.22 },
  { min: 211400, max: 403550, rate: 0.24 },
  { min: 403550, max: 512450, rate: 0.32 },
  { min: 512450, max: 768700, rate: 0.35 },
  { min: 768700, max: Infinity, rate: 0.37 },
]

// 2026 FICA
export const FICA = {
  socialSecurityRate: 0.062,
  socialSecurityWageBase: 184500,
  medicareRate: 0.0145,
  additionalMedicareRate: 0.009,
  additionalMedicareThreshold: 200000,
}

// Standard deductions 2026
export const STANDARD_DEDUCTIONS = {
  single: 16100,
  married: 32200,
  head: 24150,
}