// ─────────────────────────────────────────────────────────────────────────────
// THE LONG DARK'S PICTURES — where the road runs for centuries between two
// events (LongDark.vue), a picture of the age fades up out of the dark as it
// passes and fades away again, hung at its own date. No card, no blurb: a
// caption of a few words. The files and credits are in data/images.ts, under
// the same keys.
// ─────────────────────────────────────────────────────────────────────────────

export interface DarkArt {
  /** its key in data/images.ts */
  id: string
  /** where it hangs on the road: the year it was made */
  year: number
  caption: string
}

export const darkArt: DarkArt[] = [
  // the Ancient World
  {
    id: 'dark-warka',
    year: -3200,
    caption: 'The Warka Vase, Uruk, c. 3200 BC',
  },
  {
    id: 'dark-asmar',
    year: -2800,
    caption: 'A worshipper from Tell Asmar, c. 2800 BC',
  },
  { id: 'dark-ur', year: -2500, caption: 'The Standard of Ur, c. 2500 BC' },
  {
    id: 'dark-naramsin',
    year: -2250,
    caption: 'Naram-Sin of Akkad tramples his enemies, c. 2250 BC',
  },
  {
    id: 'dark-meketre',
    year: -1980,
    caption: 'Scribes count the grain, Egypt, c. 1980 BC',
  },
  {
    id: 'dark-akrotiri',
    year: -1650,
    caption: 'A fisherman, Akrotiri, 17th century BC',
  },
  {
    id: 'dark-menna',
    year: -1400,
    caption: 'The harvest, tomb of Menna, Egypt, c. 1400 BC',
  },
  {
    id: 'dark-ahiram',
    year: -1000,
    caption: 'The tomb of Ahiram, king of Byblos, c. 1000 BC',
  },
  // the Classical world
  {
    id: 'dark-oldwoman',
    year: -200,
    caption: 'An old woman with her chickens and basket, Greek, 2nd century BC',
  },
  {
    id: 'dark-trajan',
    year: 113,
    caption: "Trajan's Column: the conquered beg for mercy, AD 113",
  },
  {
    id: 'dark-edict',
    year: 301,
    caption: 'Diocletian fixes prices and wages, AD 301',
  },
  // the Middle Ages
  {
    id: 'dark-lindisfarne',
    year: 715,
    caption: 'The Lindisfarne Gospels, Northumbria, c. 715',
  },
]
