/**
 * THE RECKONING — the 22 faces on "History's Deadliest Dictators".
 *
 * The counting rule: civilians and prisoners killed by the regime, including
 * famines its policies caused; not soldiers killed in battle. Each figure is a
 * middle estimate from published work, not the highest one going.
 *
 *   dead     millions
 *   range    millions, as shown on the page (top seven only)
 *   camp     which kind of rule — drives the totals, the tag and the bar
 *
 * The ledger and its totals read from here. The graphic
 * (public/images/history/reckoning.webp) has its numbers baked into the image:
 * change a figure here and the graphic needs the same change.
 */
export type Camp = 'communist' | 'fascist' | 'colonial' | 'other'

export interface Ruler {
  who: string
  dead: number
  camp: Camp
  note: string
  source: string
  url: string
  /** the ledger's top seven also carry these */
  range?: string
  what?: string
  when?: string
}

const wiki = (page: string) => `https://en.wikipedia.org/wiki/${page}`
const rummel = (page: string) => `https://hawaii.edu/powerkills/${page}`

export const rulers: Ruler[] = [
  {
    who: 'Mao Zedong',
    dead: 40,
    camp: 'communist',
    range: '32–48',
    what: 'The Great Leap famine, the Cultural Revolution',
    when: '1949–1976',
    note: "Great Leap famine estimates run from 30 to 45 million; the Cultural Revolution and other campaigns add about 2.5 million. Ian Johnson's tally comes to about 42.5 million.",
    source: 'Ian Johnson, The New York Review of Books, 2018',
    url: 'https://www.nybooks.com/online/2018/02/05/who-killed-more-hitler-stalin-or-mao/',
  },
  {
    who: 'Hitler',
    dead: 17,
    camp: 'fascist',
    range: '11–21',
    what: 'The Holocaust; civilians and prisoners killed',
    when: '1933–1945',
    note: 'The broad count, with Soviet civilians and prisoners of war. Timothy Snyder counts 11 to 12 million deliberately killed; R. J. Rummel, about 21 million.',
    source: 'Holocaust victims, Wikipedia',
    url: wiki('Holocaust_victims'),
  },
  {
    who: 'Stalin',
    dead: 9,
    camp: 'communist',
    range: '6–20',
    what: 'The Holodomor, the Great Terror, the Gulag',
    when: '1924–1953',
    note: 'Timothy Snyder: about 6 million killed deliberately, 9 million with foreseeable deaths from policy. Older estimates, made before the Soviet archives opened, reach 20 million.',
    source: 'Excess mortality under Joseph Stalin, Wikipedia',
    url: wiki('Excess_mortality_under_Joseph_Stalin'),
  },
  {
    who: 'Hideki Tojo',
    dead: 6,
    camp: 'other',
    range: '3–10',
    what: "Japan's war in Asia, which Tojo led from 1941",
    when: '1937–1945',
    note: "R. J. Rummel's figure for the Japanese military's whole war, 1937–45, not only Tojo's years as prime minister.",
    source: 'Japanese war crimes, Wikipedia',
    url: wiki('Japanese_war_crimes'),
  },
  {
    who: 'Leopold II',
    dead: 5,
    camp: 'colonial',
    range: '1–10',
    what: 'The Congo Free State, his private colony',
    when: '1885–1908',
    note: 'Lost population, much of it to disease and fewer births. Modern estimates run from 1.2 to 10 million; there was no census until 1924.',
    source: 'Atrocities in the Congo Free State, Wikipedia',
    url: wiki('Atrocities_in_the_Congo_Free_State'),
  },
  {
    who: 'Lenin',
    dead: 4,
    camp: 'communist',
    range: '3–5',
    what: 'The Red Terror, War Communism, the famine of 1921',
    when: '1917–1924',
    note: 'R. J. Rummel counts about 3.3 million for 1917–22. The 1921–22 famine took about 5 million; how much of that was policy is disputed.',
    source: 'R. J. Rummel, Lethal Politics',
    url: rummel('NOTE4.HTM'),
  },
  {
    who: 'Pol Pot',
    dead: 2,
    camp: 'communist',
    range: '1.2–2.8',
    what: 'Year Zero — a quarter of Cambodia',
    when: '1975–1979',
    note: "Patrick Heuveline's demographic estimate.",
    source: 'UCLA Newsroom',
    url: 'https://newsroom.ucla.edu/releases/ucla-demographer-produces-best-estimate-yet-of-cambodias-death-toll-under-pol-pot',
  },
  {
    who: 'Kim Il Sung',
    dead: 1.5,
    camp: 'communist',
    note: "R. J. Rummel's middle estimate, which Rummel calls little more than an educated guess (0.7 to 3.5 million). It leaves out the 1990s famine, after Kim's death.",
    source: 'R. J. Rummel, Statistics of Democide',
    url: rummel('SOD.CHAP10.HTM'),
  },
  {
    who: 'Enver Pasha',
    dead: 1.5,
    camp: 'other',
    note: 'Armenians (most estimates 600,000 to 1.2 million), with Assyrians and Greeks. Responsibility was shared with the other leaders of the ruling committee.',
    source: 'Armenian genocide, Wikipedia',
    url: wiki('Armenian_genocide'),
  },
  {
    who: 'Suharto',
    dead: 0.6,
    camp: 'other',
    note: "About 500,000 in the killings of 1965–66, and at least 100,000 in occupied East Timor (the truth commission's minimum is 102,800).",
    source: 'Indonesian mass killings of 1965–66, Wikipedia',
    url: wiki('Indonesian_mass_killings_of_1965%E2%80%9366'),
  },
  {
    who: 'Yahya Khan',
    dead: 0.5,
    camp: 'other',
    note: 'Bangladesh, 1971. Estimates run from 300,000 to 3 million, and are bitterly disputed.',
    source: 'Bangladesh genocide, Wikipedia',
    url: wiki('Bangladesh_genocide'),
  },
  {
    who: 'Mengistu Haile Mariam',
    dead: 0.5,
    camp: 'communist',
    note: 'Human Rights Watch: at least half a million civilians, in the famine and forced relocation.',
    source: 'Human Rights Watch',
    url: 'https://www.hrw.org/news/1999/11/24/ethiopian-dictator-mengistu-haile-mariam',
  },
  {
    who: 'Benito Mussolini',
    dead: 0.5,
    camp: 'fascist',
    note: 'Libya, Ethiopia and the Balkans. No settled total; the figures are contested.',
    source: 'Italian war crimes, Wikipedia',
    url: wiki('Italian_war_crimes'),
  },
  {
    who: 'Omar al-Bashir',
    dead: 0.3,
    camp: 'other',
    note: "Darfur: the United Nations' 2008 estimate, an extrapolation. It leaves out the war in the south.",
    source: 'Al Jazeera',
    url: 'https://www.aljazeera.com/news/africa/2008/04/200861501610486629.html',
  },
  {
    who: 'Idi Amin',
    dead: 0.3,
    camp: 'other',
    note: 'Estimates run from about 80,000 to 500,000.',
    source: 'Mass Atrocity Endings, Tufts University',
    url: 'https://sites.tufts.edu/atrocityendings/?p=525',
  },
  {
    who: 'Saddam Hussein',
    dead: 0.25,
    camp: 'other',
    note: 'Killed or disappeared, not counting the war dead.',
    source: 'Human Rights Watch',
    url: 'https://www.hrw.org/reports/2004/iraq1104/4.htm',
  },
  {
    who: 'Bashar al-Assad',
    dead: 0.2,
    camp: 'other',
    note: "Civilians the Syrian Network for Human Rights documented as killed by the regime and its allies. A minimum; all sides' war dead are far higher.",
    source: 'Casualties of the Syrian civil war, Wikipedia',
    url: wiki('Casualties_of_the_Syrian_civil_war'),
  },
  {
    who: 'Slobodan Milošević',
    dead: 0.05,
    camp: 'other',
    note: 'An estimate of civilians killed in the wars Milošević drove (about 40,000 civilians on all sides in Bosnia alone). Some 130,000 to 140,000 people died in all, soldiers included.',
    source: 'Research and Documentation Center, Sarajevo',
    url: wiki('Research_and_Documentation_Center_in_Sarajevo'),
  },
  {
    who: 'Hafez al-Assad',
    dead: 0.03,
    camp: 'other',
    note: 'Mostly Hama, 1982, where estimates run from 10,000 to 40,000.',
    source: '1982 Hama massacre, Wikipedia',
    url: wiki('1982_Hama_massacre'),
  },
  {
    who: 'Muammar Gaddafi',
    dead: 0.01,
    camp: 'other',
    note: 'The weakest figure here: no full count exists. Some 1,270 were shot at Abu Salim prison in 1996; the 2011 war left about 7,000 rebels dead or missing.',
    source: 'Human Rights Watch; Libya Herald',
    url: 'https://www.hrw.org/news/2006/06/27/libya-june-1996-killings-abu-salim-prison',
  },
  {
    who: 'Enver Hoxha',
    dead: 0.01,
    camp: 'communist',
    note: 'About 6,000 executed, and thousands more dead in camps and prisons.',
    source: 'Netherlands Helsinki Committee',
    url: 'https://www.nhc.nl/assets/uploads/2019/09/2019-Night-of-Dicatorship-Albania-Speech.pdf',
  },
  {
    who: 'Nicolae Ceaușescu',
    dead: 0.01,
    camp: 'communist',
    note: 'Mostly women who died of unsafe abortions under the ban: about 10,000.',
    source: 'Our World in Data',
    url: 'https://ourworldindata.org/the-human-cost-of-unsafe-abortions',
  },
]

/** to the nearest half million */
const sum = (camps: Camp[]) =>
  Math.round(
    rulers
      .filter((r) => camps.includes(r.camp))
      .reduce((t, r) => t + r.dead, 0) * 2
  ) / 2

export const totals = {
  communist: sum(['communist']),
  fascist: sum(['fascist']),
  other: sum(['colonial', 'other']),
}

/** "40 million", "500,000" */
export const tollText = (dead: number) =>
  dead >= 1
    ? `${dead} million`
    : Math.round(dead * 1_000_000).toLocaleString('en-US')
