/**
 * The faces of the two answers to "who rules?", each with one line in their
 * own words. `key` is the `p-…` portrait in data/images.ts. Each side holds
 * those who governed and the thinkers who made the case, and the intro
 * (IntroBand.vue) keeps them apart: the governed first, then the thinkers, each
 * in order of birth as listed here, so no thinker sits among the dictators. A
 * click opens VoiceCard.vue. The two sides are kept about the same size.
 *
 * Quotes are from the speech, book or letter named in `source`, checked
 * against the text (November 29, 2026). Translations are the standard English
 * ones; Castro's is from the official Spanish transcript, Che Guevara's from
 * the United Nations record (A/PV.1300), Horkheimer's from the 1939 German.
 * Sowell's is from Is Reality Optional?, which is not online; it is checked
 * against Wikiquote's citation of the essay. The one unrecorded line is Louis
 * XIV's "L'État, c'est moi": it is said to have been spoken to the Parlement
 * of Paris in 1655, but no record of the day has it, so its source says
 * "Attributed".
 *
 * Quotes are set in Kay Pho Du, whose curly quote marks and apostrophes look
 * like stray accents, so they use straight ' and " only.
 */
export interface AxisPerson {
  key: string
  name: string
  life: string
  quote: string
  source: string
  /** held power: a ruler on the state's side, a leader on liberty's. The rest
   *  are the thinkers. */
  governed?: true
}

/** which answer a face gave: the total state, or liberty */
export type Side = 'state' | 'liberty'
/** a person with their portrait's file */
export type Face = AxisPerson & { src: string }

export const tyrants: AxisPerson[] = [
  {
    key: 'p-louis',
    name: 'Louis XIV',
    life: '1638–1715',
    governed: true,
    quote: 'I am the State.',
    source: 'Attributed · “L’État, c’est moi,” 1655',
  },
  {
    key: 'p-rousseau',
    name: 'Jean-Jacques Rousseau',
    life: '1712–1778',
    quote:
      'Whoever refuses to obey the general will shall be compelled to do so by the whole body. This means nothing less than that he will be forced to be free.',
    source: 'The Social Contract, 1762',
  },
  {
    key: 'p-robespierre',
    name: 'Robespierre',
    life: '1758–1794',
    governed: true,
    quote: 'Terror is nothing other than justice, prompt, severe, inflexible.',
    source: 'On the Principles of Political Morality, 1794',
  },
  {
    key: 'p-marx',
    name: 'Karl Marx',
    life: '1818–1883',
    quote:
      'The theory of the Communists may be summed up in the single sentence: Abolition of private property.',
    source: 'The Communist Manifesto, 1848',
  },
  {
    key: 'p-engels',
    name: 'Friedrich Engels',
    life: '1820–1895',
    quote:
      'A revolution is certainly the most authoritarian thing there is; it is the act whereby one part of the population imposes its will upon the other part by means of rifles, bayonets and cannon.',
    source: 'On Authority, 1872',
  },
  {
    key: 'p-lenin',
    name: 'Lenin',
    life: '1870–1924',
    governed: true,
    quote:
      "The scientific term 'dictatorship' means nothing more nor less than authority untrammelled by any laws, absolutely unrestricted by any rules whatever, and based directly on force.",
    source: 'On the Question of the Dictatorship, 1920',
  },
  {
    key: 'p-stalin',
    name: 'Stalin',
    life: '1878–1953',
    governed: true,
    quote:
      'We have passed from the policy of restricting the exploiting tendencies of the kulaks to the policy of eliminating the kulaks as a class.',
    source: 'Speech on agrarian policy, 1929',
  },
  {
    key: 'p-mussolini',
    name: 'Mussolini',
    life: '1883–1945',
    governed: true,
    quote:
      'Everything within the State, nothing outside the State, nothing against the State.',
    source: 'Speech at La Scala, Milan, 1925',
  },
  {
    key: 'p-lukacs',
    name: 'György Lukács',
    life: '1885–1971',
    quote:
      'But then the question arose: who was to save us from Western civilisation?',
    source: 'Preface to The Theory of the Novel, 1962',
  },
  {
    key: 'p-hitler',
    name: 'Hitler',
    life: '1889–1945',
    governed: true,
    quote: 'The common good before the individual good.',
    source: 'Nazi Party Programme, point 24, 1920',
  },
  {
    key: 'p-gramsci',
    name: 'Antonio Gramsci',
    life: '1891–1937',
    quote:
      "Every relationship of 'hegemony' is necessarily an educational relationship.",
    source: 'The Prison Notebooks, 1929–1935',
  },
  {
    key: 'p-mao',
    name: 'Mao',
    life: '1893–1976',
    governed: true,
    quote: 'Political power grows out of the barrel of a gun.',
    source: 'Problems of War and Strategy, 1938',
  },
  {
    key: 'p-horkheimer',
    name: 'Max Horkheimer',
    life: '1895–1973',
    quote:
      'Whoever is not willing to talk about capitalism should also keep quiet about fascism.',
    source: 'The Jews and Europe, 1939',
  },
  {
    key: 'p-marcuse',
    name: 'Herbert Marcuse',
    life: '1898–1979',
    quote:
      'Liberating tolerance, then, would mean intolerance against movements from the Right and toleration of movements from the Left.',
    source: 'Repressive Tolerance, 1965',
  },
  {
    key: 'p-adorno',
    name: 'Theodor Adorno',
    life: '1903–1969',
    quote: 'Enlightenment is totalitarian.',
    source: 'Dialectic of Enlightenment, with Max Horkheimer, 1944',
  },
  {
    key: 'p-polpot',
    name: 'Pol Pot',
    life: '1925–1998',
    governed: true,
    quote:
      'I came to carry out the struggle, not to kill people. Even now, and you can look at me, am I a savage person? My conscience is clear.',
    source: 'Interview with Nate Thayer, 1997',
  },
  {
    key: 'p-foucault',
    name: 'Michel Foucault',
    life: '1926–1984',
    quote:
      'Power is everywhere; not because it embraces everything, but because it comes from everywhere.',
    source: 'The History of Sexuality, volume 1, 1976',
  },
  {
    key: 'p-castro',
    name: 'Fidel Castro',
    life: '1926–2016',
    governed: true,
    quote:
      'Within the Revolution, everything; against the Revolution, nothing.',
    source: 'Words to the Intellectuals, Havana, 1961',
  },
  {
    key: 'p-che',
    name: 'Che Guevara',
    life: '1928–1967',
    governed: true,
    quote:
      'Executions? Yes, we have executed people; we are executing people and shall continue to execute people as long as it is necessary.',
    source: 'Reply at the United Nations General Assembly, 1964',
  },
  {
    key: 'p-derrida',
    name: 'Jacques Derrida',
    life: '1930–2004',
    quote: 'There is nothing outside of the text.',
    source: 'Of Grammatology, 1967',
  },
]

export const heroes: AxisPerson[] = [
  {
    key: 'p-locke',
    name: 'John Locke',
    life: '1632–1704',
    quote:
      'The end of law is not to abolish or restrain, but to preserve and enlarge freedom.',
    source: 'Second Treatise of Government, 1689',
  },
  {
    key: 'p-montesquieu',
    name: 'Montesquieu',
    life: '1689–1755',
    quote:
      'Every man invested with power is apt to abuse it… To prevent this abuse, it is necessary from the very nature of things that power should be a check to power.',
    source: 'The Spirit of the Laws, 1748',
  },
  {
    key: 'p-smith',
    name: 'Adam Smith',
    life: '1723–1790',
    quote:
      'It is not from the benevolence of the butcher, the brewer, or the baker that we expect our dinner, but from their regard to their own interest.',
    source: 'The Wealth of Nations, 1776',
  },
  {
    key: 'p-burke',
    name: 'Edmund Burke',
    life: '1729–1797',
    quote:
      'When bad men combine, the good must associate; else they will fall, one by one, an unpitied sacrifice in a contemptible struggle.',
    source: 'Thoughts on the Cause of the Present Discontents, 1770',
  },
  {
    key: 'p-washington',
    name: 'George Washington',
    life: '1732–1799',
    governed: true,
    quote:
      'The preservation of the sacred fire of liberty, and the destiny of the republican model of government, are justly considered as deeply, perhaps as finally staked, on the experiment entrusted to the hands of the American people.',
    source: 'First Inaugural Address, 1789',
  },
  {
    key: 'p-jefferson',
    name: 'Thomas Jefferson',
    life: '1743–1826',
    governed: true,
    quote:
      'I have sworn upon the altar of God eternal hostility against every form of tyranny over the mind of man.',
    source: 'Letter to Benjamin Rush, 1800',
  },
  {
    key: 'p-madison',
    name: 'James Madison',
    life: '1751–1836',
    governed: true,
    quote:
      'If men were angels, no government would be necessary. If angels were to govern men, neither external nor internal controls on government would be necessary.',
    source: 'Federalist No. 51, 1788',
  },
  {
    key: 'p-wilberforce',
    name: 'William Wilberforce',
    life: '1759–1833',
    governed: true,
    quote:
      'Let the consequences be what they would, I from this time determined that I would never rest till I had effected its abolition.',
    source: 'Speech to the Commons on the slave trade, 1789',
  },
  {
    key: 'p-bastiat',
    name: 'Frédéric Bastiat',
    life: '1801–1850',
    quote:
      'The state is that great fiction by which everyone tries to live at the expense of everyone else.',
    source: 'The State, 1848',
  },
  {
    key: 'p-tocqueville',
    name: 'Alexis de Tocqueville',
    life: '1805–1859',
    quote:
      'Democracy and socialism have nothing in common but one word: equality. But notice the difference: while democracy seeks equality in liberty, socialism seeks equality in restraint and servitude.',
    source: 'Speech to the Constituent Assembly, 1848',
  },
  {
    key: 'p-lincoln',
    name: 'Abraham Lincoln',
    life: '1809–1865',
    governed: true,
    quote:
      '…that government of the people, by the people, for the people, shall not perish from the earth.',
    source: 'Gettysburg Address, 1863',
  },
  {
    key: 'p-douglass',
    name: 'Frederick Douglass',
    life: '1818–1895',
    quote:
      'Power concedes nothing without a demand. It never did and it never will.',
    source: 'West India Emancipation speech, 1857',
  },
  {
    key: 'p-churchill',
    name: 'Winston Churchill',
    life: '1874–1965',
    governed: true,
    quote:
      'The inherent vice of capitalism is the unequal sharing of blessings; the inherent virtue of socialism is the equal sharing of miseries.',
    source: 'House of Commons, 1945',
  },
  {
    key: 'p-mises',
    name: 'Ludwig von Mises',
    life: '1881–1973',
    quote:
      'The program of liberalism, therefore, if condensed into a single word, would have to read: property, that is, private ownership of the means of production.',
    source: 'Liberalism, 1927',
  },
  {
    key: 'p-hayek',
    name: 'F. A. Hayek',
    life: '1899–1992',
    quote:
      "The more the state 'plans' the more difficult planning becomes for the individual.",
    source: 'The Road to Serfdom, 1944',
  },
  {
    key: 'p-reagan',
    name: 'Ronald Reagan',
    life: '1911–2004',
    governed: true,
    quote:
      'Freedom is a fragile thing and is never more than one generation away from extinction.',
    source: 'Inaugural Address as Governor of California, 1967',
  },
  {
    key: 'p-friedman',
    name: 'Milton Friedman',
    life: '1912–2006',
    quote:
      'A society that puts equality—in the sense of equality of outcome—ahead of freedom will end up with neither equality nor freedom… A society that puts freedom first will, as a happy by-product, end up with both greater freedom and greater equality.',
    source: 'Free to Choose, with Rose Friedman, 1980',
  },
  {
    key: 'p-thatcher',
    name: 'Margaret Thatcher',
    life: '1925–2013',
    governed: true,
    quote:
      "Socialist governments traditionally do make a financial mess. They always run out of other people's money.",
    source: 'Thames TV interview, 1976',
  },
  {
    key: 'p-sowell',
    name: 'Thomas Sowell',
    life: 'born 1930',
    quote:
      'The first lesson of economics is scarcity: there is never enough of anything to fully satisfy all those who want it. The first lesson of politics is to disregard the first lesson of economics.',
    source: 'Is Reality Optional?, 1993',
  },
  {
    key: 'p-simon',
    name: 'Julian Simon',
    life: '1932–1998',
    quote:
      'The ultimate resource is people—skilled, spirited, and hopeful people who will exert their wills and imaginations for their own benefit, and inevitably they will benefit not only themselves but the rest of us as well.',
    source: 'The Ultimate Resource 2, 1996',
  },
  {
    key: 'p-mccloskey',
    name: 'Deirdre McCloskey',
    life: 'born 1942',
    quote:
      "Give the middle class dignity and liberty for the first time in human history and here's what you get: the steam engine, the automatic textile loom, the assembly line, the symphony orchestra, the railway, the corporation, abolitionism…",
    source: 'Liberty and Dignity Explain the Modern World, 2011',
  },
]
