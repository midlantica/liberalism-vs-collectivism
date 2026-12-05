// ─────────────────────────────────────────────────────────────────────────────
// GALLERIES — a card that earns more than one picture (December 4: the
// Renaissance). On the wall its cover prints lie overlapped like photographs
// on a table; a tap opens a walk through them, one picture and a sentence or
// two at a time (GalleryStack.vue, GalleryTour.vue). Keyed by event id; the
// pictures and their credits are in data/images.ts.
// ─────────────────────────────────────────────────────────────────────────────

export interface Slide {
  /** its key in data/images.ts */
  image: string
  title: string
  text: string
}

export interface Gallery {
  /** the prints on the wall, back to front */
  cover: string[]
  slides: Slide[]
}

export const galleries: Record<string, Gallery> = {
  renaissance: {
    cover: ['ren-venice', 'ren-dome', 'ren-venus'],
    slides: [
      {
        image: 'ren-florence',
        title: 'Florence, a republic of guilds',
        text: 'From 1293 the old nobility is barred from office, and the priors who govern Florence come from its guilds. A city of wool merchants, bankers and craftsmen runs itself.',
      },
      {
        image: 'ren-venice',
        title: 'Venice, a republic of the sea',
        text: 'No king for a thousand years: Venice elects its doge and trades with the whole East. Constantinople is its partner, its rival, and in 1204 its victim.',
      },
      {
        image: 'ren-medici',
        title: 'Bankers, not barons',
        text: "The Medici bank, founded in 1397, makes a family with no title the richest in Florence. Cosimo de' Medici runs the city for thirty years, rarely holding office, and pays for its scholars and artists.",
      },
      {
        image: 'ren-magi',
        title: 'The ancients come home',
        text: "Florence's chancellor brings a Greek scholar to teach in 1397. In 1439 the Byzantine emperor comes for a church council, and Gozzoli is thought to have painted him here as one of the Magi. After 1453, Constantinople's scholars and books keep coming.",
      },
      {
        image: 'ren-dome',
        title: 'A goldsmith builds the dome',
        text: "The wool merchants' guild runs the cathedral works, and hires Filippo Brunelleschi, trained as a goldsmith. His dome (1420-36) is still the largest masonry dome ever built.",
      },
      {
        image: 'ren-venus',
        title: 'The old gods return',
        text: 'Botticelli paints Venus rising from the sea (c. 1485). Lost Latin books are dug out of monastery libraries, Greek ones arrive from the East, and Florence learns again to see the world as the ancients did.',
      },
      {
        image: 'ren-vitruvian',
        title: 'Ability, not birth',
        text: "Leonardo, a notary's son born out of wedlock, trains in a Florentine workshop and becomes the most celebrated mind of his age. About 1490 he draws the proportions of man, after a Roman architect.",
      },
      {
        image: 'ren-david',
        title: "The Republic's giant-killer",
        text: "The Medici are thrown out in 1494. In 1501 the wool guild's cathedral works hire a 26-year-old Michelangelo, and in 1504 the Republic sets his David outside its town hall: liberty standing up to giants.",
      },
      {
        image: 'ren-aldus',
        title: 'Venice prints the ancients',
        text: 'Cardinal Bessarion leaves his Greek manuscripts to Venice in 1468. Aldus Manutius prints Aristotle (1495-98) and Plato (1513) in Greek, and a Dutch scholar, Erasmus, comes to work at his press.',
      },
      {
        image: 'ren-cosimo',
        title: 'The patrons become princes',
        text: "Florence's liberty does not last. The Medici return in 1512, and in 1532 they make themselves hereditary dukes. The Republic that set David at its door is gone.",
      },
      {
        image: 'ren-erasmus',
        title: 'The flowering moves north',
        text: 'Erasmus takes his Greek to Cambridge, and Dürer, twice in Venice, takes its art home to Nuremberg. The spirit travels where merchants are free: to Antwerp, to Amsterdam, to London.',
      },
    ],
  },
}
