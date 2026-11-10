// ─────────────────────────────────────────────────────────────────────────────
// THE WALL — every federal program is a brick in it.
// `step` is the Spectrum step (see spectrum.ts) on which the brick is laid.
// Edit freely: add, remove, re-cost. Costs are rough current annual figures.
// ─────────────────────────────────────────────────────────────────────────────

export interface Program {
  year: number
  abbr: string
  name: string
  cost: string
  step: 'progressive' | 'newdeal' | 'greatsociety' | 'debt'
}

export const programs: Program[] = [
  {
    year: 1906,
    abbr: 'FDA',
    name: 'Pure Food and Drug Act / FDA',
    cost: '~$7B',
    step: 'progressive',
  },
  {
    year: 1913,
    abbr: 'Income Tax',
    name: 'Sixteenth Amendment — federal income tax',
    cost: 'the funding source',
    step: 'progressive',
  },
  {
    year: 1913,
    abbr: 'Fed',
    name: 'Federal Reserve System',
    cost: 'self-funded',
    step: 'progressive',
  },
  {
    year: 1914,
    abbr: 'FTC',
    name: 'Federal Trade Commission',
    cost: '~$400M',
    step: 'progressive',
  },
  {
    year: 1933,
    abbr: 'TVA',
    name: 'Tennessee Valley Authority',
    cost: 'self-funded',
    step: 'newdeal',
  },
  {
    year: 1933,
    abbr: 'FDIC',
    name: 'Federal Deposit Insurance Corporation',
    cost: 'premium-funded',
    step: 'newdeal',
  },
  {
    year: 1934,
    abbr: 'SEC',
    name: 'Securities and Exchange Commission',
    cost: '~$2.4B',
    step: 'newdeal',
  },
  {
    year: 1934,
    abbr: 'FCC',
    name: 'Federal Communications Commission',
    cost: '~$400M',
    step: 'newdeal',
  },
  {
    year: 1934,
    abbr: 'FHA',
    name: 'Federal Housing Administration',
    cost: 'part of HUD',
    step: 'newdeal',
  },
  {
    year: 1935,
    abbr: 'Social Security',
    name: 'Social Security (OASDI)',
    cost: '~$1.58T',
    step: 'newdeal',
  },
  {
    year: 1935,
    abbr: 'UI',
    name: 'Unemployment Insurance',
    cost: 'tens of $B',
    step: 'newdeal',
  },
  {
    year: 1935,
    abbr: 'NLRB',
    name: 'National Labor Relations Board',
    cost: '~$300M',
    step: 'newdeal',
  },
  {
    year: 1938,
    abbr: 'FLSA',
    name: 'Fair Labor Standards Act',
    cost: 'regulatory',
    step: 'newdeal',
  },
  {
    year: 1944,
    abbr: 'GI Bill',
    name: "Servicemen's Readjustment Act (GI Bill)",
    cost: 'via the VA',
    step: 'newdeal',
  },
  {
    year: 1964,
    abbr: 'SNAP',
    name: 'Food Stamp Act / SNAP',
    cost: '~$106B',
    step: 'greatsociety',
  },
  {
    year: 1965,
    abbr: 'Medicare',
    name: 'Medicare',
    cost: '~$997B',
    step: 'greatsociety',
  },
  {
    year: 1965,
    abbr: 'Medicaid',
    name: 'Medicaid (federal share)',
    cost: '~$668B',
    step: 'greatsociety',
  },
  {
    year: 1965,
    abbr: 'ESEA',
    name: 'Elementary and Secondary Education Act',
    cost: 'part of ED',
    step: 'greatsociety',
  },
  {
    year: 1965,
    abbr: 'HUD',
    name: 'Department of Housing and Urban Development',
    cost: '~$60B+',
    step: 'greatsociety',
  },
  {
    year: 1965,
    abbr: 'Head Start',
    name: 'Head Start',
    cost: '~$12B',
    step: 'greatsociety',
  },
  {
    year: 1970,
    abbr: 'EPA',
    name: 'Environmental Protection Agency',
    cost: '~$10B',
    step: 'debt',
  },
  {
    year: 1974,
    abbr: 'SSI',
    name: 'Supplemental Security Income',
    cost: '~$67B',
    step: 'debt',
  },
  {
    year: 1975,
    abbr: 'EITC',
    name: 'Earned Income Tax Credit',
    cost: '~$65B',
    step: 'debt',
  },
  {
    year: 1977,
    abbr: 'DOE',
    name: 'Department of Energy',
    cost: '~$45B',
    step: 'debt',
  },
  {
    year: 1979,
    abbr: 'Education',
    name: 'Department of Education',
    cost: '~$80B+',
    step: 'debt',
  },
  {
    year: 1997,
    abbr: 'CHIP',
    name: "Children's Health Insurance Program",
    cost: '~$18B',
    step: 'debt',
  },
  {
    year: 2002,
    abbr: 'DHS',
    name: 'Department of Homeland Security',
    cost: '~$60B+',
    step: 'debt',
  },
  {
    year: 2003,
    abbr: 'Part D',
    name: 'Medicare Part D (prescription drugs)',
    cost: '~$130B',
    step: 'debt',
  },
  {
    year: 2010,
    abbr: 'ACA',
    name: 'Affordable Care Act subsidies',
    cost: '~$120B',
    step: 'debt',
  },
]
