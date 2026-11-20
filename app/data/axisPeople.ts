/**
 * The faces of the two answers to "who rules?", each with one line in their
 * own words. `key` is the `p-…` portrait in data/images.ts. The intro
 * (IntroBand.vue) sets the tyrants in order of their reigns and liberty's
 * people in the order they are listed here; a click opens VoiceCard.vue.
 *
 * Quotes are from the speech, book or letter named in `source`. The one
 * exception is Louis XIV's "L'État, c'est moi": it is said to have been spoken
 * to the Parlement of Paris in 1655, but no record of the day has it, so its
 * source says "Attributed".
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
}

/** which answer a face gave: the total state, or liberty */
export type Side = 'state' | 'liberty'
/** a person with their portrait's file */
export type Face = AxisPerson & { src: string }

export const tyrants: AxisPerson[] = [
  {
    key: 'p-mussolini',
    name: 'Mussolini',
    life: '1883–1945',
    quote:
      'Everything within the state, nothing outside the state, nothing against the state.',
    source: 'Speech at La Scala, Milan, 1925',
  },
  {
    key: 'p-louis',
    name: 'Louis XIV',
    life: '1638–1715',
    quote: 'I am the State.',
    source: 'Attributed · “L’État, c’est moi,” 1655',
  },
  {
    key: 'p-hitler',
    name: 'Hitler',
    life: '1889–1945',
    quote: 'The common good before the individual good.',
    source: 'Nazi Party Programme, point 24, 1920',
  },
  {
    key: 'p-robespierre',
    name: 'Robespierre',
    life: '1758–1794',
    quote: 'Terror is nothing other than justice, prompt, severe, inflexible.',
    source: 'On the Principles of Political Morality, 1794',
  },
  {
    key: 'p-napoleon',
    name: 'Napoleon',
    life: '1769–1821',
    quote:
      'Citizens, the Revolution is fixed upon the principles which began it. It is finished.',
    source: 'Proclamation of the Consuls, 1799',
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
    key: 'p-lenin',
    name: 'Lenin',
    life: '1870–1924',
    quote:
      "The scientific term 'dictatorship' means nothing more nor less than authority untrammelled by any laws, absolutely unrestricted by any rules whatever, and based directly on force.",
    source: 'On the Question of the Dictatorship, 1920',
  },
  {
    key: 'p-stalin',
    name: 'Stalin',
    life: '1878–1953',
    quote:
      'We have passed from the policy of restricting the exploiting tendencies of the kulaks to the policy of eliminating the kulaks as a class.',
    source: 'Speech on agrarian policy, 1929',
  },
  {
    key: 'p-mao',
    name: 'Mao',
    life: '1893–1976',
    quote: 'Political power grows out of the barrel of a gun.',
    source: 'Problems of War and Strategy, 1938',
  },
  {
    key: 'p-polpot',
    name: 'Pol Pot',
    life: '1925–1998',
    quote:
      'I came to carry out the struggle, not to kill people. Even now, and you can look at me, am I a savage person? My conscience is clear.',
    source: 'Interview with Nate Thayer, 1997',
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
    quote:
      'The preservation of the sacred fire of liberty, and the destiny of the republican model of government, are justly considered as deeply, perhaps as finally staked, on the experiment entrusted to the hands of the American people.',
    source: 'First Inaugural Address, 1789',
  },
  {
    key: 'p-jefferson',
    name: 'Thomas Jefferson',
    life: '1743–1826',
    quote:
      'I have sworn upon the altar of God eternal hostility against every form of tyranny over the mind of man.',
    source: 'Letter to Benjamin Rush, 1800',
  },
  {
    key: 'p-madison',
    name: 'James Madison',
    life: '1751–1836',
    quote:
      'If men were angels, no government would be necessary. If angels were to govern men, neither external nor internal controls on government would be necessary.',
    source: 'Federalist No. 51, 1788',
  },
  {
    key: 'p-wilberforce',
    name: 'William Wilberforce',
    life: '1759–1833',
    quote:
      'Let the consequences be what they would, I from this time determined that I would never rest till I had effected its abolition.',
    source: 'Speech to the Commons on the slave trade, 1789',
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
    quote:
      'The inherent vice of capitalism is the unequal sharing of blessings; the inherent virtue of socialism is the equal sharing of miseries.',
    source: 'House of Commons, 1945',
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
    key: 'p-thatcher',
    name: 'Margaret Thatcher',
    life: '1925–2013',
    quote:
      "Socialist governments traditionally do make a financial mess. They always run out of other people's money.",
    source: 'Thames TV interview, 1976',
  },
  {
    key: 'p-reagan',
    name: 'Ronald Reagan',
    life: '1911–2004',
    quote:
      'Freedom is a fragile thing and is never more than one generation away from extinction.',
    source: 'Inaugural Address as Governor of California, 1967',
  },
]
