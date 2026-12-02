// ─────────────────────────────────────────────────────────────────────────────
// THE LEVIATHAN — what the machine does to a people.
//
// In 1651 Thomas Hobbes drew the state as a giant crowned man whose body is
// made of his subjects. This section animates that picture: the giant grows
// out of the crowd, absorbs it, wires in the Academy and the Media, is
// crushed by its own debt, and falls — and then, chained, is put back in
// its place.
//
// Like the Spectrum, the story is a list of STEPS, one block of text each.
// Whichever block the reader has scrolled to is the current step, and the
// stage depends on nothing but that step's number. Edit the words freely.
//
//   scene.giant     how big the giant stands (1 = full height)
//   scene.absorbed  how many of the 200 citizens have become part of it
//   scene.taken     how many of the 36 newcomers have
//   stat            the number under the step, and the long line it sits on
//
// Every figure is approximate and rounded; sources are named on each `stat`.
// The numbers to re-check before publishing are listed in Leviathan-Notes.txt.
// ─────────────────────────────────────────────────────────────────────────────

type Pt = [x: number, y: number]

export interface Stat {
  label: string
  value: string
  unit: string
  series: Pt[]
  projected?: Pt[]
  refLine?: { value: number; label: string }
  max?: number
  source: string
}

export interface Scene {
  giant: number
  absorbed: number
  taken: number
}

export interface LeviathanStep {
  id: string
  kicker: string
  title: string
  text: string
  scene: Scene
  stat?: Stat
  /** further reading, set in a line under the copy */
  links?: Array<{ label: string; href: string }>
}

/** the population of the stage */
export const CITIZENS = 200
export const NEWCOMERS = 36

export const steps: LeviathanStep[] = [
  {
    id: 'help',
    kicker: 'It always begins kindly',
    title: 'They came to help.',
    text: 'A pension for the widow. Insurance against a bad harvest. A safety net, a helping hand, a war on poverty. Every program on the wall was sold as compassion, and plenty of the people who built them meant it. But a government big enough to give you everything has to be big enough to take it first.',
    scene: { giant: 0.34, absorbed: 8, taken: 0 },
    stat: {
      label: 'All government spending',
      value: '≈ 37%',
      unit: 'of GDP — federal, state and local (2024)',
      series: [
        [1913, 8],
        [1929, 11],
        [1940, 20],
        [1950, 23],
        [1960, 27],
        [1970, 31],
        [1980, 33],
        [1990, 34],
        [2000, 32],
        [2010, 40],
        [2020, 45],
        [2024, 37],
      ],
      max: 50,
      source: 'Approximate. OMB Historical Tables; Census of Governments.',
    },
  },
  {
    id: 'grows',
    kicker: 'The ratchet',
    title: 'It grows.',
    text: 'Every crisis is a reason to grow, and no crisis is ever a reason to shrink. War, depression, recession, pandemic: the state swells for the emergency and never goes all the way back down. Its rulebook grows faster than its budget. The Federal Register, where new federal rules are printed, ran to 2,620 pages in 1936. Even in 2025, a year of cutting, it ran past 60,000, written by people nobody elected.',
    scene: { giant: 0.62, absorbed: 28, taken: 0 },
    stat: {
      label: 'The Federal Register',
      value: '≈ 61,000',
      unit: 'pages printed in a year (2025)',
      series: [
        [1936, 2620],
        [1950, 9562],
        [1960, 14479],
        [1970, 20036],
        [1975, 60221],
        [1980, 87012],
        [1986, 47418],
        [1990, 53620],
        [2000, 83294],
        [2010, 81405],
        [2016, 97110],
        [2020, 87352],
        [2023, 90402],
        [2024, 107262],
        [2025, 61461],
      ],
      source:
        'Office of the Federal Register; 2025 as reported by the Competitive Enterprise Institute. Note the dip: Reagan cut it nearly in half.',
    },
  },
  {
    id: 'corrupts',
    kicker: 'Follow the money',
    title: 'It corrupts.',
    text: 'Pile trillions of dollars in one city and everyone who wants some will move in next door. Lobbyists, contractors, consultants and grant-writers settle around the capital, and some of the richest counties in America — Loudoun, Fairfax, Arlington, Howard — now ring a city that makes nothing anyone buys. Washington cannot even keep track of what it hands out: the GAO counts $162 billion paid in error in a single year, and some $2.8 trillion since 2003. Lobbying pays better than building, so fewer people build.',
    scene: { giant: 0.8, absorbed: 40, taken: 0 },
    stat: {
      label: 'Lobbying Washington',
      value: '$4.4 billion',
      unit: 'spent in a single year (2024)',
      series: [
        [1998, 1.45],
        [2000, 1.57],
        [2005, 2.44],
        [2008, 3.31],
        [2010, 3.52],
        [2015, 3.22],
        [2020, 3.53],
        [2024, 4.44],
      ],
      source: 'OpenSecrets, from lobbying disclosures. Improper payments: GAO.',
    },
  },
  {
    id: 'dependent',
    kicker: 'The hand that feeds',
    title: 'It makes us dependent.',
    text: 'Each check makes a constituent, and each constituent is a vote for more checks. In 1929 about one dollar in a hundred of Americans’ personal income came from a government transfer. Today it is nearly one in five. About 66 million people are on Medicaid. Once that many people depend on a program, no politician dares touch it, and the strings run both ways: the voter is tied to the state, and the politicians who grow the state are tied to the voters who depend on it.',
    scene: { giant: 1, absorbed: 78, taken: 0 },
    stat: {
      label: 'Government transfers',
      value: '≈ 18%',
      unit: 'of all personal income (2023)',
      series: [
        [1929, 1],
        [1940, 4],
        [1950, 6.5],
        [1960, 7],
        [1970, 9],
        [1980, 12],
        [1990, 13],
        [2000, 13],
        [2010, 18],
        [2020, 21],
        [2023, 18],
      ],
      source: 'Bureau of Economic Analysis, personal income accounts.',
    },
  },
  {
    id: 'demoralized',
    kicker: 'What it takes away',
    title: 'It demoralizes.',
    text: 'The state can write a check. It cannot be a father. As it took over the work that families, churches and neighbors used to do, the families, churches and neighbors withered. In 1960 one American child in twenty was born outside marriage; now it is two in five. One prime-age man in ten has left the workforce altogether, against one in thirty in 1965. A people relieved of its duties loses its purpose, and a people without purpose stops building.',
    scene: { giant: 1, absorbed: 86, taken: 0 },
    stat: {
      label: 'Born outside marriage',
      value: '40%',
      unit: 'of American births (2023)',
      series: [
        [1940, 3.8],
        [1950, 4],
        [1960, 5.3],
        [1970, 10.7],
        [1980, 18.4],
        [1990, 28],
        [2000, 33.2],
        [2009, 41],
        [2023, 40],
      ],
      max: 50,
      source: 'CDC, National Center for Health Statistics.',
    },
  },
  {
    id: 'cradles',
    kicker: 'The empty nursery',
    title: 'Then we stop having children.',
    text: 'Children were once how you were cared for in old age. Now the state promises to do it, and economists have measured what follows: the bigger the public pension, the fewer the babies. It is not the only cause: cities, the Pill, the price of a house and women’s careers all count too, and South Korea, with a leaner welfare state than Europe’s, has the lowest birth rate on Earth. But it is a cause, and the one a government chooses. Add a culture that treats a family as a cost and a career as the point, and the cradles empty. A people needs 2.1 children per woman to replace itself. America had 3.7 in 1957. In 2024 it had 1.6, a record low, and births fell again in 2025.',
    scene: { giant: 1, absorbed: 90, taken: 0 },
    stat: {
      label: 'Children per woman',
      value: '1.6',
      unit: 'in 2024, a record low',
      series: [
        [1920, 3.26],
        [1930, 2.53],
        [1936, 2.15],
        [1945, 2.42],
        [1957, 3.77],
        [1965, 2.91],
        [1976, 1.74],
        [1990, 2.08],
        [2007, 2.12],
        [2015, 1.84],
        [2020, 1.64],
        [2024, 1.6],
      ],
      refLine: { value: 2.1, label: 'replacement' },
      max: 4,
      source:
        'CDC/NCHS. Pensions and fertility: Boldrin, De Nardi & Jones, “Fertility and Social Security” (2015).',
    },
  },
  {
    id: 'whopays',
    kicker: 'The arithmetic',
    title: 'Who pays for the Leviathan?',
    text: 'Social Security and Medicare are not savings accounts. Today’s workers pay today’s retirees, which works only while there are many more of the first than the second. In 1950 sixteen workers paid in for every person drawing benefits. Today it is fewer than three, falling toward two. The Trustees say the retirement trust fund runs dry in 2032, and when it does the law cuts every check by more than a fifth. A pyramid needs a wide base, and ours is narrowing.',
    scene: { giant: 1, absorbed: 96, taken: 0 },
    stat: {
      label: 'Workers per retiree',
      value: '2.7',
      unit: 'paying in per Social Security beneficiary (2024)',
      series: [
        [1950, 16.5],
        [1960, 5.1],
        [1970, 3.7],
        [1980, 3.2],
        [1990, 3.4],
        [2000, 3.4],
        [2010, 2.9],
        [2020, 2.7],
        [2024, 2.7],
      ],
      projected: [
        [2024, 2.7],
        [2035, 2.3],
      ],
      max: 18,
      source:
        'Social Security Trustees Reports: ratios 2025, trust-fund date 2026. Dashed: projected.',
    },
  },
  {
    id: 'import',
    kicker: 'The machine’s answer',
    title: 'So it imports the payers.',
    text: 'If the people will not have the children the machine needs, it will bring them in from abroad. Washington’s own actuaries count on it: in the Social Security Trustees’ projections, the more immigrants arrive, the longer the trust funds last. The foreign-born population has gone from 9.6 million in 1970 to about 52 million, the most in American history, some 14 million of them here illegally. This is no knock on the people who come; most come to work, as our grandparents did. It is a knock on a machine that sees newcomer and native alike as revenue. And the sums are not simple: the National Academies found that over a lifetime an immigrant without a high-school diploma costs the public purse more than he pays in, though the children of immigrants are among the strongest contributors of all. Import tens of millions to feed the Leviathan and many of them end up fed by it. Europe ran this experiment first. Denmark’s Finance Ministry counts its non-Western immigrants and their descendants as a net cost of some 27 billion kroner a year, and it was Denmark’s Social Democrats, the party that built its welfare state, who set the goal of taking no asylum seekers at all.',
    scene: { giant: 1, absorbed: 100, taken: 12 },
    stat: {
      label: 'Foreign-born residents',
      value: '≈ 52 million',
      unit: 'in 2025, a record',
      series: [
        [1850, 2.2],
        [1870, 5.6],
        [1890, 9.2],
        [1910, 13.5],
        [1930, 14.2],
        [1950, 10.3],
        [1970, 9.6],
        [1990, 19.8],
        [2000, 31.1],
        [2010, 40],
        [2020, 45],
        [2025, 52],
      ],
      source:
        'Census Bureau; Pew Research Center (2025). Fiscal impact: National Academies, 2017. Denmark: Ministry of Finance, figures for 2019 (published 2023). Social Security: the Trustees’ reports, on immigration.',
    },
  },
  {
    id: 'priesthood',
    kicker: 'The sword and the crozier',
    title: 'The Academy and the Media join the machine.',
    text: 'Hobbes’s giant holds a sword for the civil power and a crozier for the church. The modern one has a new clergy. The universities live on federal loans and grants (Washington holds some $1.6 trillion in student debt) and teach that the state is the answer to every question; at the top liberal-arts colleges, registered Democrats outnumber Republicans on the faculty ten to one. In the newsrooms, 3.4% of journalists call themselves Republicans. None of them has to be ordered. “Will no one rid me of this meddlesome priest?” Henry II is supposed to have sighed, and four knights rode for Canterbury. The machine only has to sigh. The heretic is cancelled, denied tenure, fact-checked and deplatformed by volunteers.',
    scene: { giant: 1, absorbed: 104, taken: 14 },
    stat: {
      label: 'Trust in the mass media',
      value: '31%',
      unit: 'of Americans (2024), from 72% in 1976',
      series: [
        [1976, 72],
        [1997, 53],
        [2004, 44],
        [2008, 43],
        [2016, 32],
        [2018, 45],
        [2020, 40],
        [2024, 31],
      ],
      max: 80,
      source:
        'Gallup. Faculty: Langbert, Academic Questions (2018). Journalists: Indiana University, The American Journalist (2022).',
    },
  },
  {
    id: 'weight',
    kicker: '“Will no one rid me of this meddlesome debt?”',
    title: 'The weight.',
    text: 'A machine this size costs more than any people will agree to pay in taxes, so it borrows. The federal debt is now more than {debt}. Interest alone now costs more than the entire defense budget, and the Congressional Budget Office expects the debt to break its all-time record, set at the end of the Second World War, in 2030, this time with no war to end. Every indebted Leviathan finds the same knight in the end: the printing press. Rome debased its coins. Revolutionary France printed assignats. In 2022 American prices rose 9.1% in a year.',
    scene: { giant: 1, absorbed: 110, taken: 16 },
    stat: {
      label: 'Federal debt held by the public',
      value: '≈ 100%',
      unit: 'of GDP (2025)',
      series: [
        [1900, 7],
        [1916, 3],
        [1919, 33],
        [1929, 16],
        [1940, 44],
        [1946, 106],
        [1974, 23],
        [1990, 41],
        [2000, 33],
        [2007, 35],
        [2012, 70],
        [2020, 98],
        [2025, 100],
      ],
      projected: [
        [2025, 100],
        [2035, 118],
      ],
      max: 125,
      source: 'Congressional Budget Office. Dashed: CBO projection.',
    },
    links: [
      {
        label: 'Watch it climb: U.S. Debt Clock',
        href: 'https://www.usdebtclock.org/',
      },
      {
        label: 'The official daily figure: Treasury, Debt to the Penny',
        href: 'https://fiscaldata.treasury.gov/datasets/debt-to-the-penny/debt-to-the-penny',
      },
    ],
  },
  {
    id: 'collapse',
    kicker: 'The end of the road',
    title: 'And then it falls.',
    text: 'A civilization is thousands of years of trial and error, stored up in families and churches, in common law and free markets, in habits nobody remembers learning. The Leviathan spends that inheritance the way it spends money, as if it could never run out. It can. Rome debased the denarius from nearly pure silver to a bronze coin with a silver wash, and the Western Empire came apart. Habsburg Spain, with the silver of a continent, defaulted again and again until its empire was gone. Bourbon France went bankrupt in 1788 and lost everything in 1789. A hundred years ago America was the confident heir to all of it. A people that eats its seed corn does not get another harvest.',
    scene: { giant: 1, absorbed: 110, taken: 16 },
    stat: {
      label: 'Silver in a Roman coin',
      value: '≈ 2%',
      unit: 'by AD 268, from ~97% under Augustus',
      series: [
        [14, 97],
        [64, 93],
        [117, 89],
        [180, 75],
        [211, 55],
        [250, 40],
        [268, 2],
      ],
      max: 100,
      source: 'Approximate; from the assays of the denarius and antoninianus.',
    },
  },
  {
    id: 'extinction',
    kicker: 'Like locusts',
    title: 'And then a culture is gone.',
    text: 'Like locusts, the machine strips one field and moves on to the next. Imported workers fill the gap for a while, but within a generation or two their families shrink to match, and the machine needs the next people, and the next. A culture is thousands of years of songs, prayers and stories handed down from parent to child. If we stop handing it down, it can be gone in a few generations. Look at what the planners left behind: China, after the one-child policy, is down to one child per woman and shrinking, and North Korea traded an ancient culture for the worship of one family. No culture on earth deserves to be erased, ours or any other.',
    scene: { giant: 1, absorbed: 110, taken: 16 },
    stat: {
      label: 'Children per woman, China',
      value: '1.0',
      unit: 'in 2023, from 6.1 in 1970',
      series: [
        [1960, 4.45],
        [1965, 6.61],
        [1970, 6.08],
        [1975, 3.57],
        [1980, 2.74],
        [1990, 2.51],
        [1995, 1.59],
        [2000, 1.63],
        [2010, 1.69],
        [2016, 1.77],
        [2020, 1.24],
        [2023, 1.0],
      ],
      refLine: { value: 2.1, label: 'replacement' },
      max: 7,
      source:
        'World Bank, from the UN Population Division. One-child policy: 1980 to 2015.',
    },
  },
  {
    id: 'quote',
    kicker: 'Edward Gibbon, 1776',
    title: 'Good, false, and useful.',
    text: 'Edward Gibbon wrote of the gods of Rome that the people thought them all equally true, the philosopher equally false, and the magistrate equally useful. He published it in 1776, the year of the Declaration of Independence, in the first volume of The Decline and Fall of the Roman Empire. The line is often pinned on Seneca. Update it for the new religion of the Secular Left, with its own saints and its own catechisms, and it fits just as well.',
    scene: { giant: 1, absorbed: 110, taken: 16 },
  },
  {
    id: 'up',
    kicker: 'It is not gravity',
    title: 'The way back is up.',
    text: 'None of this is a law of nature. It is policy, and policy has been reversed before. After the First World War federal spending fell from $18.5 billion to about $3 billion, Harding and Coolidge cut taxes and paid down a third of the debt, and the Twenties roared. After the Second, spending fell from $93 billion to $30 billion in three years, and the depression the experts predicted never came. In the 1990s welfare reform put work back at the center, and the budget ran four straight surpluses. Chain the giant, and the people stand up again. Not left, not right: up.',
    scene: { giant: 0.3, absorbed: 0, taken: 0 },
  },
]

export const stepIndex: Record<string, number> = Object.fromEntries(
  steps.map((s, i) => [s.id, i])
)

/** the quote, as the stage sets it */
export const QUOTE = {
  lines: [
    'The Left’s ideology is regarded',
    'by the common people as good,',
    'by the wise as false, and',
    'by the rulers as useful.',
  ],
  cite: 'after Edward Gibbon',
}

/** The debt, for the stage's running counter and every {debt} in the copy.
 *  The page asks /api/debt once for Treasury's latest daily figure (Debt to
 *  the Penny; see composables/useDebt.ts). This is the fallback if that
 *  fails: Treasury's total for 19 November 2026, rising $2.41 trillion over
 *  the year before. */
export const DEBT = {
  at: Date.parse('2026-11-19T21:00:00Z'),
  dollars: 40_709_780_700_317,
  perSecond: 2_410_407_614_339 / (365 * 24 * 3600),
  date: '2026-11-19',
}
