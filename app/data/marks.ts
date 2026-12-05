/**
 * THE RATCHET AND THE TORCH — marks on timeline cards, each opening a pop-up.
 *   ratchet  something grew and never fully came back
 *   torch    something was won
 * Keyed by the card's id in data/events.ts. Check every fact and quotation
 * against its source before adding one. Copy here takes straight quotes: the
 * body face draws curly ones like stray accents.
 */
export interface Mark {
  kind: 'ratchet' | 'torch'
  title: string
  rows: { label: string; text: string[] }[]
  sources: { name: string; url: string }[]
}

export const marks: Record<string, Mark> = {
  ambrose: {
    kind: 'torch',
    title: 'Spark: Ambrose and Theodosius, 390',
    rows: [
      {
        label: 'Before',
        text: [
          'Rome had worshipped its emperors as gods, and the emperor answered to no one.',
        ],
      },
      {
        label: 'The spark',
        text: [
          'After the massacre at Thessalonica, Ambrose wrote to Theodosius: "I dare not offer the sacrifice if you intend to be present." The emperor did public penance.',
        ],
      },
      {
        label: 'What it lit',
        text: [
          'A ruler answerable to a law above him, guarded by a body he did not control. Medieval bishops and popes would hold kings to the same standard, at Canossa among other places.',
        ],
      },
      {
        label: 'The other side',
        text: [
          'The church also served power. In 380 Theodosius made Nicene Christianity compulsory and branded dissenters "foolish madmen." In 388 Ambrose talked him out of making Christians rebuild a synagogue they had burned at Callinicum.',
        ],
      },
    ],
    sources: [
      {
        name: 'Theodoret, Church History 5.17',
        url: 'https://www.newadvent.org/fathers/27025.htm',
      },
      {
        name: 'Ambrose, Letter 51, to Theodosius',
        url: 'https://www.newadvent.org/fathers/340951.htm',
      },
      {
        name: 'Ambrose, Sermon against Auxentius',
        url: 'https://www.tertullian.org/fathers2/NPNF2-10/Npnf2-10-50.htm',
      },
      {
        name: 'Ambrose, Letter 40, on Callinicum',
        url: 'https://www.newadvent.org/fathers/340940.htm',
      },
      {
        name: 'Theodosian Code 16.1.2',
        url: 'https://sourcebooks.fordham.edu/source/theodcodeXVI.asp',
      },
    ],
  },
  canossa: {
    kind: 'torch',
    title: 'Spark: Canossa, 1077',
    rows: [
      {
        label: 'Before',
        text: [
          'Kings named bishops, and in 1046 an emperor deposed three rival popes. Pope Gelasius had written in 494 that "there are two powers... by which this world is chiefly ruled," but the crown had swallowed both.',
        ],
      },
      {
        label: 'The spark',
        text: [
          'Gregory VII banned kings from investing bishops, excommunicated Henry IV, and made him beg at Canossa.',
        ],
      },
      {
        label: 'What it lit',
        text: [
          "Two powers, neither able to swallow the other. The Concordat of Worms in 1122 split a bishop's spiritual office from his lands. The legal historian Harold Berman traces the Western legal tradition to this struggle.",
        ],
      },
      {
        label: 'The other side',
        text: [
          'Neither side wanted liberty. Gregory claimed the right "to depose emperors," and in 1302 Pope Boniface VIII declared it "absolutely necessary for salvation that every human creature be subject to the Roman Pontiff." Henry had his revenge: he took Rome in 1084, set up his own pope, and Gregory died in exile.',
        ],
      },
    ],
    sources: [
      {
        name: 'Gregory VII to the German princes, 1077 (Avalon Project)',
        url: 'https://avalon.law.yale.edu/medieval/inv08.asp',
      },
      {
        name: 'Henry IV to Gregory VII, 1076',
        url: 'https://sourcebooks.fordham.edu/source/henry4-to-g7a.asp',
      },
      {
        name: 'Dictatus Papae, 1075',
        url: 'https://sourcebooks.fordham.edu/source/g7-dictpap.asp',
      },
      {
        name: 'Gelasius I to Emperor Anastasius, 494',
        url: 'https://sourcebooks.fordham.edu/source/gelasius1.asp',
      },
      {
        name: 'Unam Sanctam, 1302',
        url: 'https://sourcebooks.fordham.edu/source/b8-unam.asp',
      },
      {
        name: 'Harold Berman, Law and Revolution (Harvard, 1983)',
        url: 'https://www.hup.harvard.edu/books/9780674517769',
      },
    ],
  },
  deuteronomy: {
    kind: 'torch',
    title: 'Spark: a King Under the Law, 7th century BC',
    rows: [
      {
        label: 'Before',
        text: [
          'Kings handed down the law and answered only to the gods. Hammurabi says the gods called him to it.',
        ],
      },
      {
        label: 'The spark',
        text: [
          'Deuteronomy 17 bars the king from hoarding horses, wives, silver and gold, and orders him to copy out the law and read it all his days, "that his heart be not lifted up above his brethren."',
        ],
      },
      {
        label: 'What it lit',
        text: [
          "Prophets who confronted kings to their faces: Nathan with David, Elijah with Ahab over the vineyard the king took from Naboth. In 1776 Thomas Paine quoted Samuel's warning at length in Common Sense.",
        ],
      },
      {
        label: 'Who broke it',
        text: [
          'Solomon, by the Bible\'s own account. He brought horses out of Egypt, made silver "as stones" in Jerusalem and took seven hundred wives, "and his wives turned away his heart."',
        ],
      },
    ],
    sources: [
      {
        name: 'Deuteronomy 17 (King James Version)',
        url: 'https://www.biblegateway.com/passage/?search=Deuteronomy+17&version=KJV',
      },
      {
        name: '1 Samuel 8 (King James Version)',
        url: 'https://www.biblegateway.com/passage/?search=1+Samuel+8&version=KJV',
      },
      {
        name: '1 Kings 10–11 (King James Version)',
        url: 'https://www.biblegateway.com/passage/?search=1+Kings+10-11&version=KJV',
      },
      {
        name: 'Thomas Paine, Common Sense, 1776',
        url: 'https://www.ushistory.org/paine/commonsense/sense3.htm',
      },
    ],
  },
  solon: {
    kind: 'torch',
    title: 'Spark: Solon, 594 BC',
    rows: [
      {
        label: 'Before',
        text: [
          'An Athenian who could not pay could be "haled into slavery, and their children with them."',
        ],
      },
      {
        label: 'The spark',
        text: [
          'Solon cancelled the debts, freed the debt slaves and banned any loan secured on a person.',
        ],
      },
      {
        label: 'What it lit',
        text: [
          "Aristotle names three of his laws as the most democratic: that ban, the right of anyone to seek justice for someone wronged, and appeal to the people's courts.",
        ],
      },
      {
        label: 'Who tried to put it out',
        text: [
          'Peisistratus, tyrant from 561 BC. Aristotle says he kept the people busy on their farms so they had neither the wish nor the time for public affairs, and took a tenth of all they grew.',
        ],
      },
    ],
    sources: [
      {
        name: 'Aristotle, The Athenian Constitution (Kenyon translation)',
        url: 'http://classics.mit.edu/Aristotle/athenian_const.1.1.html',
      },
    ],
  },
  'twelve-tables': {
    kind: 'torch',
    title: 'Spark: the Twelve Tables, 451–450 BC',
    rows: [
      {
        label: 'Before',
        text: [
          'A tribune called the consuls\' power "almost more harsh and oppressive than that of the kings had been."',
        ],
      },
      {
        label: 'The spark',
        text: [
          'The plebeians forced the law into writing. Engraved in bronze, it was set up in public for anyone to read.',
        ],
      },
      {
        label: 'What it lit',
        text: [
          'Law that is written, public and the same for all. Livy called the Tables "the source of all public and private jurisprudence," and Cicero learned them by heart as a boy. The Roman law that grew from them runs through Justinian\'s Code into the law of most of Europe.',
        ],
      },
      {
        label: 'Not yet',
        text: [
          'The same Tables banned marriage between patricians and plebeians. The plebeians had the ban repealed in 445 BC.',
        ],
      },
    ],
    sources: [
      {
        name: 'Livy, History of Rome, book 3 (Roberts translation)',
        url: 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.02.0026:book=3:chapter=34',
      },
      {
        name: 'The Twelve Tables (Avalon Project, Yale)',
        url: 'https://avalon.law.yale.edu/ancient/twelve_tables.asp',
      },
      {
        name: 'Cicero, On the Laws 3.44 (Latin)',
        url: 'https://www.thelatinlibrary.com/cicero/leg3.shtml',
      },
    ],
  },
  'leon-cortes': {
    kind: 'torch',
    title: 'Spark: the Cortes of León, 1188',
    rows: [
      {
        label: 'Before',
        text: ['Kings took counsel from bishops and nobles.'],
      },
      {
        label: 'The spark',
        text: [
          'Alfonso IX called representatives of the towns to sit with them.',
        ],
      },
      {
        label: 'What it lit',
        text: [
          "Decrees protecting home and property, the right to seek justice, and the king's duty to consult the Cortes before going to war.",
        ],
      },
      {
        label: 'Not yet',
        text: [
          'These meetings were exceptional. Commoners did not yet sit regularly.',
        ],
      },
    ],
    sources: [
      {
        name: 'The Decreta of León, UNESCO',
        url: 'https://en.unesco.org/memoryoftheworld/registry/251',
      },
      {
        name: 'The Cortes of León',
        url: 'https://en.wikipedia.org/wiki/Cortes_of_Le%C3%B3n_of_1188',
      },
    ],
  },
  pico: {
    kind: 'torch',
    title: 'Spark: the Dignity of Man, 1486',
    rows: [
      { label: 'Before', text: ["Birth and rank fixed a person's place."] },
      {
        label: 'The spark',
        text: [
          'In the speech, God tells Adam that, unlike every other creature, Adam has no fixed nature and may become what Adam chooses.',
        ],
      },
      {
        label: 'What it lit',
        text: ["The idea that a person's worth lies in the power to choose."],
      },
      {
        label: 'Who tried to put it out',
        text: [
          'Pope Innocent VIII condemned the theses the speech was written to open. Pico fled to France and was arrested there.',
        ],
      },
    ],
    sources: [
      {
        name: 'Pico, Stanford Encyclopedia',
        url: 'https://plato.stanford.edu/entries/pico-della-mirandola/',
      },
      {
        name: 'The Oration',
        url: 'https://en.wikipedia.org/wiki/Oration_on_the_Dignity_of_Man',
      },
    ],
  },
  salamanca: {
    kind: 'torch',
    title: 'Spark: Salamanca, 1500s',
    rows: [
      {
        label: 'Before',
        text: [
          'Spain had conquered much of the Americas and was taking what it found.',
        ],
      },
      {
        label: 'The spark',
        text: [
          'Vitoria argued in 1539 that the native peoples were true owners of their property and their own affairs.',
        ],
      },
      {
        label: 'What it lit',
        text: [
          "A language of natural rights and limits on power. Mariana turned it on the king's own coinage.",
        ],
      },
      {
        label: 'Who tried to put it out',
        text: [
          'Mariana was arrested in 1609, and copies of the tract were taken out of circulation.',
        ],
      },
    ],
    sources: [
      {
        name: 'School of Salamanca, Stanford Encyclopedia',
        url: 'https://plato.stanford.edu/entries/school-salamanca/',
      },
      {
        name: 'Juan de Mariana',
        url: 'https://en.wikipedia.org/wiki/Juan_de_Mariana',
      },
    ],
  },
  semayne: {
    kind: 'torch',
    title: "Spark: Semayne's Case, 1604",
    rows: [
      {
        label: 'Before',
        text: [
          "The old law already let a man defend his house against thieves. What it had never pinned down was how far the king's own officers could go.",
        ],
      },
      {
        label: 'The spark',
        text: [
          'Coke\'s report: "That the house of everyone is to him as his castle and fortress, as well for his defence against injury and violence, as for his repose."',
        ],
      },
      {
        label: 'The other side',
        text: [
          'The castle had a gate. "In all cases when the King is party, the sheriff (if the doors be not open) may break [into] the party\'s house", once he has said why he has come and asked for the doors to be opened. Coke drew a line the Crown had to answer for, not a wall it could never cross.',
        ],
      },
      {
        label: 'What it lit',
        text: [
          'Boston, 1761: James Otis against general search warrants. "A man\'s house is his castle; and whilst he is quiet, he is as well guarded as a prince in his castle." Thirty years later the Fourth Amendment wrote it into American law.',
          'London, 1763: William Pitt against a cider tax that let excise men search the homes where farmers kept their cider. "The poorest man may in his cottage bid defiance to all the forces of the Crown... the rain may enter; but the King of England cannot enter!" (as Lord Brougham reported it in 1839).',
        ],
      },
    ],
    sources: [
      {
        name: "Semayne's Case, 5 Co. Rep. 91a (text)",
        url: 'https://groups.csail.mit.edu/mac/classes/6.805/admin/admin-fall-2005/weeks/semayne.html',
      },
      {
        name: 'Otis, Against Writs of Assistance (1761)',
        url: 'https://en.wikiquote.org/wiki/James_Otis_Jr.',
      },
      {
        name: 'Pitt, as reported by Brougham (1839)',
        url: 'https://en.wikiquote.org/wiki/William_Pitt,_1st_Earl_of_Chatham',
      },
      {
        name: 'The Cider Bill of 1763',
        url: 'https://en.wikipedia.org/wiki/Cider_Bill_of_1763',
      },
    ],
  },
  mayflower: {
    kind: 'torch',
    title: 'Spark: the Mayflower Compact, 1620',
    rows: [
      {
        label: 'Before',
        text: [
          'Their patent was for Virginia, far to the south. Off Cape Cod some aboard said that once ashore "none had power to command them."',
        ],
      },
      {
        label: 'The spark',
        text: [
          'Forty-one men promised, "in the presence of God, and one of another," to make "just and equal laws" and to obey them.',
        ],
      },
      {
        label: 'Three years later',
        text: [
          'Plymouth farmed in common at first, as its London investors required, and went hungry. In 1623 Governor Bradford gave each family its own plot: "The women now went willingly into the field, and took their little ones with them to set corn."',
          'So much, he wrote, for "that conceit of Plato\'s and other ancients," that taking away property would make men "happy and flourishing; as if they were wiser than God."',
        ],
      },
      {
        label: 'The other side',
        text: [
          'Only men signed, and they signed as "loyal subjects" of King James. It was a covenant among settlers, not a Democracy, and in 1691 Plymouth was swallowed by Massachusetts.',
        ],
      },
    ],
    sources: [
      {
        name: 'The Mayflower Compact, Pilgrim Hall Museum',
        url: 'https://www.pilgrimhall.org/the-mayflower-compact/',
      },
      {
        name: 'Bradford, History of Plymouth Plantation (1856 edition), pp. 89-90 and 134-135, spelling modernised',
        url: 'https://archive.org/details/historyofplymout00inbrad',
      },
    ],
  },
  putney: {
    kind: 'torch',
    title: 'Spark: the Putney Debates, 1647',
    rows: [
      {
        label: 'Before',
        text: [
          "Kings claimed to rule by God's appointment, and the vote belonged to men of property.",
        ],
      },
      {
        label: 'The spark',
        text: [
          'Colonel Rainsborough: "For really I think that the poorest he that is in England hath a life to live, as the greatest he."',
          '"Every man that is to live under a government ought first by his own consent to put himself under that government."',
        ],
      },
      {
        label: 'The other side',
        text: [
          'Henry Ireton: no one has a right to a share in the affairs of the kingdom "that hath not a permanent fixed interest in this kingdom."',
        ],
      },
      {
        label: 'What it lit',
        text: [
          'Government by consent, equal law and liberty of conscience, argued aloud by soldiers and officers face to face.',
        ],
      },
      {
        label: 'Who tried to put it out',
        text: [
          'The generals closed the debate. Private Richard Arnold was shot at Corkbush Field that November, and the record lay forgotten until 1890.',
        ],
      },
    ],
    sources: [
      {
        name: 'The Putney Debates',
        url: 'https://en.wikipedia.org/wiki/Putney_Debates',
      },
      {
        name: 'The Corkbush Field mutiny',
        url: 'https://en.wikipedia.org/wiki/Corkbush_Field_mutiny',
      },
    ],
  },
  amsterdam: {
    kind: 'torch',
    title: 'Spark: Amsterdam, the refuge',
    rows: [
      {
        label: 'Before',
        text: [
          'Across much of Europe the ruler chose the religion, and the censor chose the books.',
        ],
      },
      {
        label: 'The spark',
        text: [
          "Spinoza's Theological-Political Treatise of 1670: in a free state people may think what they like and say what they think.",
        ],
      },
      {
        label: 'What it lit',
        text: [
          'Grotius had argued the seas are free to all, and Locke wrote on toleration while in exile there.',
        ],
      },
      {
        label: 'Who tried to put it out',
        text: [
          "Grotius was imprisoned and escaped in a chest of books. Spinoza's treatise was banned in 1674.",
        ],
      },
    ],
    sources: [
      {
        name: "Spinoza's treatise",
        url: 'https://en.wikipedia.org/wiki/Tractatus_Theologico-Politicus',
      },
      {
        name: 'Hugo Grotius',
        url: 'https://en.wikipedia.org/wiki/Hugo_Grotius',
      },
    ],
  },
  cadiz: {
    kind: 'torch',
    title: 'Spark: the Cortes of Cádiz, 1812',
    rows: [
      { label: 'Before', text: ['An absolute monarchy, then a French army.'] },
      {
        label: 'The spark',
        text: [
          'A constitution: sovereignty in the nation, separated powers, a free press.',
        ],
      },
      {
        label: 'What it lit',
        text: ['The word "liberal" as the name of a political side.'],
      },
      {
        label: 'What it left out',
        text: ['Roman Catholicism remained the only legal religion.'],
      },
      {
        label: 'Who tried to put it out',
        text: [
          'Ferdinand VII abolished it in 1814 and arrested leading liberals. An army mutiny brought it back in 1820.',
        ],
      },
    ],
    sources: [
      {
        name: 'The Constitution of 1812',
        url: 'https://en.wikipedia.org/wiki/Spanish_Constitution_of_1812',
      },
      {
        name: 'Spanish liberalism',
        url: 'https://en.wikipedia.org/wiki/Spanish_liberalism',
      },
    ],
  },
  'roman-republic': {
    kind: 'torch',
    title: 'Spark: the Roman Republic, 509 BC',
    rows: [
      { label: 'Before', text: ['Kings ruled Rome.'] },
      {
        label: 'The spark',
        text: [
          'Rome threw out its last king and chose two consuls, elected yearly, each able to block the other.',
        ],
      },
      {
        label: 'What it lit',
        text: [
          'Power divided against itself. The American founders read Roman history closely, and named their upper house the Senate.',
        ],
      },
      {
        label: 'Who tried to put it out',
        text: ['Caesar, then Augustus, who ended it in all but name.'],
      },
    ],
    sources: [
      {
        name: 'The Roman Republic',
        url: 'https://en.wikipedia.org/wiki/Roman_Republic',
      },
    ],
  },
  'athens-democracy': {
    kind: 'torch',
    title: 'Spark: Athenian Democracy, 508 BC',
    rows: [
      { label: 'Before', text: ['Power went with birth and wealth.'] },
      {
        label: 'The spark',
        text: [
          "Cleisthenes' reforms put real power in an assembly of citizens. Women, slaves and foreigners had no part in it.",
        ],
      },
      {
        label: 'What it lit',
        text: [
          'The word Democracy, and the idea that ordinary people can govern.',
        ],
      },
      {
        label: 'Who tried to put it out',
        text: ['Oligarchs in 411 and 404 BC, and Macedon in 322 BC.'],
      },
    ],
    sources: [
      { name: 'Cleisthenes', url: 'https://en.wikipedia.org/wiki/Cleisthenes' },
    ],
  },
  augustus: {
    kind: 'ratchet',
    title: 'Click: Augustus, 27 BC',
    rows: [
      {
        label: 'Before',
        text: [
          'Rome was a Republic, with two consuls elected for a year at a time.',
        ],
      },
      {
        label: 'The click',
        text: [
          'The Senate named Octavian "Augustus". The forms of the Republic stayed; the power did not.',
        ],
      },
      {
        label: 'What never came back',
        text: [
          'The Republic. Emperors followed in Rome until 476, and in Constantinople until 1453.',
        ],
      },
    ],
    sources: [
      { name: 'Augustus', url: 'https://en.wikipedia.org/wiki/Augustus' },
    ],
  },
  althing: {
    kind: 'torch',
    title: 'Spark: the Althing, 930',
    rows: [
      { label: 'Before', text: ['The settlers of Iceland had no king.'] },
      {
        label: 'The spark',
        text: [
          'They met at Thingvellir and founded an assembly to make law and settle disputes.',
        ],
      },
      {
        label: 'What it lit',
        text: ['One of the oldest parliaments in the world.'],
      },
      {
        label: 'Who tried to put it out',
        text: [
          'Iceland submitted to Norway in 1262, and the Danish crown abolished the Althing in 1800. It was back by 1845.',
        ],
      },
    ],
    sources: [
      {
        name: 'Britannica, the Althing',
        url: 'https://www.britannica.com/topic/Althing',
      },
    ],
  },
  'magna-carta': {
    kind: 'torch',
    title: 'Spark: Magna Carta, 1215',
    rows: [
      {
        label: 'Before',
        text: ['King John took land, levied money and jailed men at will.'],
      },
      {
        label: 'The spark',
        text: [
          'Runnymede, June 1215. "No free man shall be seized or imprisoned ... except by the lawful judgement of his equals or by the law of the land."',
        ],
      },
      {
        label: 'What it lit',
        text: [
          'The Petition of Right in 1628 and the Habeas Corpus Act in 1679 looked back to that clause. So does due process in the US Bill of Rights.',
        ],
      },
      {
        label: 'Who tried to put it out',
        text: [
          'Pope Innocent III annulled it in August 1215, and war followed. It came back in 1216, 1217 and 1225.',
        ],
      },
    ],
    sources: [
      {
        name: 'The 1215 charter, British Library translation',
        url: 'https://sourcebooks.web.fordham.edu/source/magnacarta.asp',
      },
      {
        name: 'Britannica, the reissues',
        url: 'https://www.britannica.com/topic/Magna-Carta/Reissues-of-1216-1217-and-1225',
      },
    ],
  },
  montfort: {
    kind: 'torch',
    title: "Spark: De Montfort's Parliament, 1265",
    rows: [
      {
        label: 'Before',
        text: ['A king consulted his barons and bishops, when he chose to.'],
      },
      {
        label: 'The spark',
        text: [
          'Simon de Montfort summoned knights from the shires and townsmen from the boroughs to Parliament.',
        ],
      },
      {
        label: 'What it lit',
        text: [
          "The seed of the House of Commons. Edward I's Model Parliament of 1295 kept the practice.",
        ],
      },
      {
        label: 'Who tried to put it out',
        text: [
          'Montfort was killed at Evesham that August. The idea outlived its author.',
        ],
      },
    ],
    sources: [
      {
        name: "Simon de Montfort's Parliament",
        url: "https://en.wikipedia.org/wiki/Simon_de_Montfort's_Parliament",
      },
    ],
  },
  gutenberg: {
    kind: 'torch',
    title: 'Spark: the printing press, c. 1440',
    rows: [
      {
        label: 'Before',
        text: ['Books were copied by hand, and few people owned one.'],
      },
      {
        label: 'The spark',
        text: [
          'Movable type, developed in Mainz around the middle of the 1400s.',
        ],
      },
      {
        label: 'What it lit',
        text: [
          "Within decades presses ran across Europe. Luther's theses travelled on them.",
        ],
      },
      {
        label: 'Who tried to put it out',
        text: [
          "Licensing laws, and from 1559 the Catholic Church's Index of Forbidden Books.",
        ],
      },
    ],
    sources: [
      {
        name: 'Johannes Gutenberg',
        url: 'https://en.wikipedia.org/wiki/Johannes_Gutenberg',
      },
      {
        name: 'The Index of Forbidden Books',
        url: 'https://en.wikipedia.org/wiki/Index_Librorum_Prohibitorum',
      },
    ],
  },
  'dutch-republic': {
    kind: 'torch',
    title: 'Spark: the Act of Abjuration, 1581',
    rows: [
      {
        label: 'Before',
        text: ['Philip II of Spain ruled the Low Countries.'],
      },
      {
        label: 'The spark',
        text: [
          'The Dutch renounced their king: "a prince is constituted by God to be ruler of a people, to defend them from oppression and violence." One who does the opposite may be set aside.',
        ],
      },
      {
        label: 'What it lit',
        text: [
          'A merchant Republic that sheltered printers, dissenters and Jews.',
        ],
      },
      {
        label: 'Who tried to put it out',
        text: [
          'Spain fought on, and recognised Dutch independence only in 1648.',
        ],
      },
    ],
    sources: [
      {
        name: 'The Act of Abjuration, Fordham Sourcebook',
        url: 'https://sourcebooks.web.fordham.edu/mod/1581dutch.asp',
      },
    ],
  },
  'bill-of-rights-1689': {
    kind: 'torch',
    title: 'Spark: the English Bill of Rights, 1689',
    rows: [
      {
        label: 'Before',
        text: [
          'James II had set aside laws and raised money without Parliament.',
        ],
      },
      {
        label: 'The spark',
        text: [
          '"Excessive bail ought not to be required, nor excessive fines imposed, nor cruel and unusual punishments inflicted."',
        ],
      },
      {
        label: 'What it lit',
        text: ['The Eighth Amendment repeats that line almost word for word.'],
      },
      {
        label: 'Who tried to put it out',
        text: ['The exiled Stuarts. Jacobite risings ran until 1746.'],
      },
    ],
    sources: [
      {
        name: 'The Bill of Rights, legislation.gov.uk',
        url: 'https://www.legislation.gov.uk/aep/WillandMarSess2/1/2/introduction',
      },
    ],
  },
  'lexington-concord': {
    kind: 'torch',
    title: 'Spark: Lexington and Concord, 1775',
    rows: [
      {
        label: 'Before',
        text: [
          'General Gage ordered his regulars to "seize and destroy all artillery, Ammunition, Provisions, Tents, Small Arms, and all Military Stores whatever" at Concord. The colony was to be disarmed.',
        ],
      },
      {
        label: 'The spark',
        text: [
          "Farmers and tradesmen who drilled on the village green, standing up to the king's regulars on their own doorsteps.",
        ],
      },
      {
        label: 'What it lit',
        text: [
          'Eight years of war, and a country. In 1791 the Second Amendment: "the right of the people to keep and bear Arms, shall not be infringed."',
          'Emerson\'s hymn for the Concord monument ends on the reason: "Spirit, that made those heroes dare / To die, and leave their children free."',
        ],
      },
      {
        label: 'The other side',
        text: [
          'No one knows who fired first on Lexington Green. The witnesses could not agree then, and historians cannot now.',
        ],
      },
    ],
    sources: [
      {
        name: 'April 19, 1775, National Park Service',
        url: 'https://www.nps.gov/mima/learn/historyculture/april-19-1775.htm',
      },
      {
        name: 'Emerson, Concord Hymn (Wikisource)',
        url: 'https://en.wikisource.org/wiki/Concord_Hymn',
      },
      {
        name: 'The Bill of Rights, National Archives',
        url: 'https://www.archives.gov/founding-docs/bill-of-rights-transcript',
      },
    ],
  },
  'common-sense': {
    kind: 'torch',
    title: 'Spark: Common Sense, 1776',
    rows: [
      {
        label: 'Before',
        text: [
          'A year into the fighting, Congress still called itself loyal. In July 1775 it sent the king the Olive Branch Petition. He refused to read it and proclaimed the colonies in rebellion.',
        ],
      },
      {
        label: 'The spark',
        text: [
          'Paine proposed a crown for America, laid on its charter so the world would know that here "THE LAW IS KING," and then, at the end of the ceremony, "demolished, and scattered among the people whose right it is."',
        ],
      },
      {
        label: 'What it lit',
        text: [
          '"The cause of America is in a great measure the cause of all mankind." Six months later, the Declaration.',
        ],
      },
      {
        label: 'The other side',
        text: [
          'Paine carried the fire to France, was elected to its Convention though he spoke no French, and argued against executing the king. In December 1793 the Terror locked him in the Luxembourg prison. The American minister, James Monroe, got him out in November 1794.',
        ],
      },
    ],
    sources: [
      {
        name: 'Paine, Common Sense (ushistory.org)',
        url: 'https://www.ushistory.org/paine/commonsense/sense4.htm',
      },
      {
        name: 'The Olive Branch Petition',
        url: 'https://en.wikipedia.org/wiki/Olive_Branch_Petition',
      },
      {
        name: 'Thomas Paine',
        url: 'https://en.wikipedia.org/wiki/Thomas_Paine',
      },
    ],
  },
  declaration: {
    kind: 'torch',
    title: 'Spark: the Declaration, 1776',
    rows: [
      {
        label: 'Before',
        text: [
          'Rights came, in practice, from a crown that could take them back.',
        ],
      },
      {
        label: 'The spark',
        text: [
          '"We hold these truths to be self-evident, that all men are created equal."',
        ],
      },
      {
        label: 'What it lit',
        text: [
          'Seneca Falls in 1848, Frederick Douglass and Martin Luther King all called on it.',
        ],
      },
      {
        label: 'The seal they proposed',
        text: [
          'That August, Franklin, Adams and Jefferson proposed a Great Seal on which the Red Sea closes over Pharaoh as Moses stretches his hand over it, with the motto "Rebellion to Tyrants is Obedience to God." Congress chose another design, but Jefferson put the motto on his own seal.',
        ],
      },
      {
        label: 'Who tried to put it out',
        text: [
          'Britain, by war until 1783. At home, slavery defied it until 1865.',
        ],
      },
    ],
    sources: [
      {
        name: 'The Declaration, National Archives',
        url: 'https://www.archives.gov/founding-docs/declaration-transcript',
      },
      {
        name: 'The first Great Seal committee, 1776',
        url: 'https://greatseal.com/committees/firstcomm/reverse.html',
      },
      {
        name: "Franklin's proposal for the Great Seal (Founders Online)",
        url: 'https://founders.archives.gov/documents/Franklin/01-22-02-0330',
      },
    ],
  },
  'wealth-of-nations': {
    kind: 'torch',
    title: 'Spark: The Wealth of Nations, 1776',
    rows: [
      {
        label: 'Before',
        text: [
          'Governments granted monopolies and steered trade to hoard gold and silver.',
        ],
      },
      {
        label: 'The spark',
        text: [
          '"It is not from the benevolence of the butcher, the brewer, or the baker, that we expect our dinner, but from their regard to their own interest."',
        ],
      },
      {
        label: 'What it lit',
        text: [
          'The case for free trade. Britain repealed its Corn Laws in 1846.',
        ],
      },
      {
        label: 'Who tried to put it out',
        text: ['Tariff walls, in every generation since.'],
      },
    ],
    sources: [
      {
        name: 'Adam Smith, Econlib',
        url: 'https://www.econlib.org/library/Smith/smWN.html',
      },
    ],
  },
  'washington-resigns': {
    kind: 'torch',
    title: 'Spark: Washington goes home, 1783',
    rows: [
      {
        label: 'Before',
        text: [
          'Victorious generals kept their armies and took the state: Caesar, Cromwell. In 1782 a colonel wrote to Washington suggesting a king.',
        ],
      },
      {
        label: 'At Newburgh, 1783',
        text: [
          'When officers talked of turning on Congress, he talked them down, fumbling for his glasses: "Gentlemen, you will permit me to put on my spectacles, for I have not only grown gray but almost blind in the service of my country."',
        ],
      },
      {
        label: 'What it lit',
        text: [
          'He will go home to his farm, the painter Benjamin West told George III. "The King said if He did He would be the greatest man in the world." So West told the diarist Joseph Farington, in 1799; he told it differently to others.',
          'In 1796 he declined a third term. No President won one until 1940, and since 1951 the Constitution forbids it.',
        ],
      },
      {
        label: 'The other side',
        text: [
          "Mount Vernon was worked by 317 enslaved people. His will freed the 124 he owned, and Martha freed them in 1801. The 153 from her first husband's estate he could not legally free.",
        ],
      },
    ],
    sources: [
      {
        name: 'The resignation address (Teaching American History, from Founders Online)',
        url: 'https://teachingamericanhistory.org/document/resignation-address/',
      },
      {
        name: 'George Washington, "The Greatest Man in the World"? (Library of Congress)',
        url: 'https://blogs.loc.gov/manuscripts/2022/12/george-washington-the-greatest-man-in-the-world/',
      },
      {
        name: 'The Newburgh Conspiracy',
        url: 'https://en.wikipedia.org/wiki/Newburgh_Conspiracy',
      },
      {
        name: 'George Washington and slavery',
        url: 'https://en.wikipedia.org/wiki/George_Washington_and_slavery',
      },
      {
        name: 'The Twenty-second Amendment',
        url: 'https://en.wikipedia.org/wiki/Twenty-second_Amendment_to_the_United_States_Constitution',
      },
    ],
  },
  constitution: {
    kind: 'torch',
    title: 'Spark: the Constitution, 1787',
    rows: [
      {
        label: 'Before',
        text: [
          'A loose league under the Articles of Confederation, with a Congress that could not even raise a tax.',
        ],
      },
      {
        label: 'The spark',
        text: [
          '"We the People of the United States... do ordain and establish this Constitution." Not a king\'s charter granted downward, but a people\'s grant of limited power upward.',
        ],
      },
      {
        label: 'What it lit',
        text: [
          'The oldest written national constitution still in force. France, which began its revolution two years later, has had more than a dozen.',
        ],
      },
      {
        label: 'The other side',
        text: [
          'Slavery is never named, yet it is there: "three fifths of all other Persons," twenty more years of the slave trade, and anyone "held to Service or Labour" who fled to be "delivered up."',
        ],
      },
    ],
    sources: [
      {
        name: 'The Constitution, National Archives',
        url: 'https://www.archives.gov/founding-docs/constitution-transcript',
      },
      {
        name: 'The Federalist No. 51 (Avalon Project, Yale)',
        url: 'https://avalon.law.yale.edu/18th_century/fed51.asp',
      },
    ],
  },
  'bill-of-rights': {
    kind: 'torch',
    title: 'Spark: the Bill of Rights, 1791',
    rows: [
      {
        label: 'Before',
        text: [
          'A constitution with no bill of rights. Madison had doubted that lists would help: "Repeated violations of these parchment barriers have been committed by overbearing majorities in every State."',
        ],
      },
      {
        label: 'The spark',
        text: [
          '"The right of the people to be secure in their persons, houses, papers, and effects, against unreasonable searches and seizures, shall not be violated."',
        ],
      },
      {
        label: 'What it lit',
        text: [
          "Coke's castle of 1604 and Otis's plea of 1761, made supreme law.",
        ],
      },
      {
        label: 'The other side',
        text: [
          'At first it bound only Congress: in Barron v. Baltimore (1833) the Supreme Court held the states free of it. Since the Fourteenth Amendment of 1868, most of it has been applied to them, case by case.',
        ],
      },
      {
        label: 'Who tried to put it out',
        text: ['The Sedition Act of 1798, within seven years.'],
      },
    ],
    sources: [
      {
        name: 'The Bill of Rights, National Archives',
        url: 'https://www.archives.gov/founding-docs/bill-of-rights-transcript',
      },
      {
        name: "Madison to Jefferson, 17 October 1788 (The Founders' Constitution)",
        url: 'https://press-pubs.uchicago.edu/founders/documents/v1ch14s47.html',
      },
      {
        name: 'Barron v. Baltimore',
        url: 'https://en.wikipedia.org/wiki/Barron_v._Baltimore',
      },
    ],
  },
  burke: {
    kind: 'torch',
    title: 'Spark: Burke, 1790',
    rows: [
      {
        label: 'Before',
        text: [
          "The Revolution in France set out to build liberty from first principles, the Rights of Man, on ground cleared of everything old: the Church's lands taken, the nobility abolished, the old provinces redrawn as departments.",
        ],
      },
      {
        label: 'The spark',
        text: [
          'Liberty is not invented; it is inherited. England, Burke wrote, had always claimed its liberties "as an entailed inheritance derived to us from our forefathers, and to be transmitted to our posterity."',
          'Society is "a partnership not only between those who are living, but between those who are living, those who are dead, and those who are to be born."',
        ],
      },
      {
        label: 'What it lit',
        text: [
          'He had sided with the Americans, and in 1791 he said why that was no contradiction: he "considered the Americans as standing at that time, and in that controversy, in the same relation to England as England did to King James the Second in 1688."',
          'Hayek, in 1960: in America "the defender of the American tradition was a liberal in the European sense," and "it is still possible to defend individual liberty by defending long-established institutions."',
        ],
      },
      {
        label: 'The other side',
        text: [
          'Burke defended throne and altar too: the French queen, the nobility, an established church. Paine answered him in 1791: "He pities the plumage, but forgets the dying bird." On the Continent conservatism kept that shape, and in Germany it built the welfare state to guard the crown.',
          'Hayek drew the line: "even Edmund Burke remained an Old Whig to the end and would have shuddered at the thought of being regarded as a Tory." Hayek called himself "an unrepentant Old Whig."',
        ],
      },
    ],
    sources: [
      {
        name: 'Burke, Reflections on the Revolution in France (Works, vol. 3)',
        url: 'https://www.gutenberg.org/ebooks/15679',
      },
      {
        name: 'Burke, An Appeal from the New to the Old Whigs (Works, vol. 4)',
        url: 'https://www.gutenberg.org/ebooks/15700',
      },
      {
        name: 'Burke, Speech on Conciliation with America, 1775',
        url: 'https://www.gutenberg.org/ebooks/5655',
      },
      {
        name: 'Paine, Rights of Man, 1791',
        url: 'https://www.gutenberg.org/ebooks/3742',
      },
      {
        name: 'Hayek, "Why I Am Not a Conservative," 1960',
        url: 'https://fee.org/resources/why-i-am-not-a-conservative/',
      },
    ],
  },
  'abolition-britain': {
    kind: 'torch',
    title: 'Spark: Britain abolishes slavery, 1807 and 1833',
    rows: [
      {
        label: 'Before',
        text: ['Britain was one of the great slave-trading nations.'],
      },
      {
        label: 'The spark',
        text: [
          'Parliament ended the trade in 1807, and slavery in most of the empire in 1833.',
        ],
      },
      {
        label: 'What it lit',
        text: [
          "The Royal Navy's West Africa Squadron took about 1,600 slave ships and freed some 150,000 people.",
        ],
      },
      {
        label: 'A ratchet too?',
        text: [
          'Britain never brought slavery back. But the ban took decades of enforcement to make real, and about 50 million people live in modern slavery today.',
        ],
      },
    ],
    sources: [
      {
        name: 'The West Africa Squadron',
        url: 'https://en.wikipedia.org/wiki/West_Africa_Squadron',
      },
      {
        name: 'Modern slavery figures: see the 2021 card',
        url: '/sources#timeline',
      },
    ],
  },
  'civil-war': {
    kind: 'torch',
    title: 'Spark: the 13th Amendment, 1865',
    rows: [
      {
        label: 'Before',
        text: ['Nearly 4 million people were held as slaves.'],
      },
      {
        label: 'The spark',
        text: [
          '"Neither slavery nor involuntary servitude, except as a punishment for crime ... shall exist within the United States."',
        ],
      },
      {
        label: 'What it lit',
        text: [
          'The 14th and 15th Amendments: citizenship, equal protection and the vote for Black men.',
        ],
      },
      {
        label: 'Who tried to put it out',
        text: ['Black Codes, the Klan and, from 1877, Jim Crow.'],
      },
    ],
    sources: [
      {
        name: 'The 13th Amendment, National Archives',
        url: 'https://www.archives.gov/milestone-documents/13th-amendment',
      },
    ],
  },
  'gettysburg-address': {
    kind: 'torch',
    title: 'Spark: the Gettysburg Address, 1863',
    rows: [
      {
        label: 'Before',
        text: [
          'In 1857 the Supreme Court ruled in Dred Scott that Black Americans "are not included, and were not intended to be included, under the word \'citizens\' in the Constitution."',
        ],
      },
      {
        label: 'The spark',
        text: [
          '"...that this nation, under God, shall have a new birth of freedom — and that government of the people, by the people, for the people, shall not perish from the earth."',
        ],
      },
      {
        label: 'Two hours, two minutes',
        text: [
          'Edward Everett, who spoke first, wrote to Lincoln the next day: "I should be glad, if I could flatter myself that I came as near to the central idea of the occasion, in two hours, as you did in two minutes."',
        ],
      },
      {
        label: 'What it lit',
        text: [
          "A war for the Union recast as a war for the Declaration's promise. The words are carved in the Lincoln Memorial, where the March on Washington ended in 1963.",
        ],
      },
    ],
    sources: [
      {
        name: 'The Gettysburg Address, all five copies (Abraham Lincoln Online)',
        url: 'https://www.abrahamlincolnonline.org/lincoln/speeches/gettysburg.htm',
      },
      {
        name: 'Dred Scott v. Sandford',
        url: 'https://en.wikipedia.org/wiki/Dred_Scott_v._Sandford',
      },
      {
        name: 'Lincoln Memorial inscriptions, National Park Service',
        url: 'https://www.nps.gov/linc/learn/historyculture/inscriptions.htm',
      },
    ],
  },
  'serfs-freed': {
    kind: 'torch',
    title: 'Spark: Russia frees its serfs, 1861',
    rows: [
      {
        label: 'Before',
        text: [
          'Some 23 million privately held serfs were bound to their masters.',
        ],
      },
      {
        label: 'The spark',
        text: ["Alexander II's Emancipation Manifesto, March 1861."],
      },
      {
        label: 'What it lit',
        text: [
          'Freed serfs could marry, own property and go to law in their own names.',
        ],
      },
      {
        label: 'Who tried to put it out',
        text: [
          'The terms: peasants paid for their land for decades. In the 1930s collective farms tied them down again.',
        ],
      },
    ],
    sources: [
      {
        name: 'The emancipation of 1861',
        url: 'https://en.wikipedia.org/wiki/Emancipation_reform_of_1861',
      },
    ],
  },
  bismarck: {
    kind: 'ratchet',
    title: "Click: Bismarck's social insurance, 1883",
    rows: [
      {
        label: 'Before',
        text: [
          'Sickness and old age fell mostly to families, churches, guilds and savings clubs.',
        ],
      },
      {
        label: 'The click',
        text: [
          'The Kaiser\'s message of November 1881, read out by Bismarck and signed by him: the cure for social ills was to come "not only through the repression of Social Democratic excesses but also through the consistent and positive promotion of workers\' welfare."',
          'Sickness insurance in 1883, accident insurance in 1884, old-age insurance in 1889.',
        ],
      },
      {
        label: 'What never came back',
        text: [
          'Germany has kept the system through two world wars and several kinds of government, and much of the world copied it.',
          'Bismarck saw it coming, in June 1881: "State Socialism will make its way. Whoever takes up this idea again will come to power."',
        ],
      },
    ],
    sources: [
      {
        name: 'Busch, Bismarck: Some Secret Pages of His History, vol. 2 (1898)',
        url: 'https://www.gutenberg.org/ebooks/70943',
      },
      {
        name: 'The Imperial Message of November 17, 1881 (GHDI)',
        url: 'https://germanhistorydocs.org/en/forging-an-empire-bismarckian-germany-1866-1890/ghdi:document-1808',
      },
      {
        name: 'State Socialism in Germany',
        url: 'https://en.wikipedia.org/wiki/State_Socialism_(Germany)',
      },
    ],
  },
  'statue-of-liberty': {
    kind: 'torch',
    title: 'Spark: Liberty Enlightening the World, 1886',
    rows: [
      {
        label: 'Before',
        text: [
          "For most of history the common man did not choose his country. The serf could not even leave his lord's land.",
        ],
      },
      {
        label: 'The spark',
        text: [
          '"Give me your tired, your poor, / Your huddled masses yearning to breathe free." Emma Lazarus, 1883; on the pedestal since 1903.',
        ],
      },
      {
        label: 'At her feet',
        text: [
          '"A broken shackle and chain lie at the Statue\'s right foot." Édouard de Laboulaye, the Frenchman who first proposed the statue, was president of the French Anti-Slavery Society.',
        ],
      },
      {
        label: 'The other side',
        text: [
          'The door was never open to all: the Chinese Exclusion Act of 1882 barred Chinese laborers, and in 1924 quotas shut out Asia and favoured northern Europe.',
        ],
      },
      {
        label: 'The opposite',
        text: ['In 1961 East Germany built a wall to keep its own people in.'],
      },
    ],
    sources: [
      {
        name: 'The Statue of Liberty and abolition, National Park Service',
        url: 'https://www.nps.gov/stli/learn/historyculture/abolition.htm',
      },
      {
        name: 'The New Colossus, National Park Service',
        url: 'https://www.nps.gov/stli/learn/historyculture/colossus.htm',
      },
      {
        name: 'Ellis Island history, National Park Service',
        url: 'https://www.nps.gov/elis/learn/historyculture/index.htm',
      },
      {
        name: 'The Chinese Exclusion Act',
        url: 'https://en.wikipedia.org/wiki/Chinese_Exclusion_Act',
      },
      {
        name: 'The Immigration Act of 1924',
        url: 'https://en.wikipedia.org/wiki/Immigration_Act_of_1924',
      },
    ],
  },
  '1913': {
    kind: 'ratchet',
    title: 'Click: the income tax, 1913',
    rows: [
      {
        label: 'Before',
        text: [
          'No federal income tax. The Civil War one ended after 1872, and the Supreme Court struck down the next in 1895.',
        ],
      },
      {
        label: 'Warned at the time',
        text: [
          'Justice Stephen Field, 1895: "The present assault upon capital is but the beginning."',
          'Richard E. Byrd, Speaker of Virginia\'s House of Delegates, 1910: "A hand from Washington will be stretched out and placed upon every man\'s business."',
        ],
      },
      {
        label: 'The click',
        text: ['The 16th Amendment, 1913. A top rate of 7%.'],
      },
      {
        label: 'What never came back',
        text: [
          'The top rate hit 77% in 1918. It fell to the mid-20s in the 1920s, never to 7% again, and the tax never left.',
        ],
      },
    ],
    sources: [
      {
        name: 'Arthur Ekirch, Cato Journal, 1981',
        url: 'https://www.cato.org/sites/cato.org/files/serials/files/cato-journal/1981/5/cj1n1-9.pdf',
      },
      {
        name: 'Tax Policy Center, top rates',
        url: 'https://taxpolicycenter.org/publications/brief-history-top-tax-rate',
      },
    ],
  },
  bolshevik: {
    kind: 'ratchet',
    title: 'Click: the Bolsheviks, 1917',
    rows: [
      {
        label: 'Before',
        text: [
          'The Tsar fell in March 1917, and the new government promised free elections.',
        ],
      },
      {
        label: 'The click',
        text: [
          'The Bolsheviks seized power in November, lost the election that followed, and in January 1918 shut down the elected assembly after one day. Their secret police was founded within weeks.',
        ],
      },
      {
        label: 'What never came back',
        text: [
          'Free national elections, for about seventy years. The secret police, under new names, never went away.',
        ],
      },
    ],
    sources: [
      {
        name: 'The Russian Revolution',
        url: 'https://en.wikipedia.org/wiki/Russian_Revolution',
      },
      { name: 'The Cheka', url: 'https://en.wikipedia.org/wiki/Cheka' },
    ],
  },
  'new-deal': {
    kind: 'ratchet',
    title: 'Click: the New Deal, 1933',
    rows: [
      {
        label: 'Before',
        text: [
          'In 1925 the federal government spent about 3.5% of what the economy produced.',
        ],
      },
      {
        label: 'The click',
        text: [
          'Relief, farm controls, the SEC, deposit insurance and, in 1935, Social Security.',
        ],
      },
      {
        label: 'What never came back',
        text: [
          'Courts and Congress undid some of it. Social Security, the SEC and deposit insurance remain, and federal spending has not been below 8% of the economy since.',
        ],
      },
    ],
    sources: [
      {
        name: 'The Social Security Act, National Archives',
        url: 'https://www.archives.gov/milestone-documents/social-security-act',
      },
      { name: 'Federal spending since 1792', url: '/sources#spectrum' },
    ],
  },
  marcuse: {
    kind: 'ratchet',
    title: 'Click: the Frankfurt School, 1934',
    rows: [
      {
        label: 'Before',
        text: [
          'Marxism expected the workers to revolt. In America, mostly, they did not.',
        ],
      },
      {
        label: 'The click',
        text: [
          'The Frankfurt institute moved to Columbia in 1934. By the 1960s Herbert Marcuse was a hero of the New Left, and Rudi Dutschke was calling for a long march through the institutions.',
        ],
      },
      {
        label: 'What never came back',
        text: [
          'Among college faculty, those calling themselves liberal or far left rose from about 42% in 1990 to about 60% by 2014. The survey shows the shift; it does not by itself prove the cause.',
        ],
      },
    ],
    sources: [
      {
        name: 'The Frankfurt School',
        url: 'https://en.wikipedia.org/wiki/Frankfurt_School',
      },
      {
        name: 'Faculty surveys, Heterodox Academy',
        url: 'https://heterodoxacademy.org/blog/are-colleges-and-universities-too-liberal-what-the-research-says-about-the-political-composition-of-campuses-and-campus-climate/',
      },
    ],
  },
  mao: {
    kind: 'ratchet',
    title: 'Click: Mao wins China, 1949',
    rows: [
      {
        label: 'Before',
        text: [
          'A Republic torn by war, but with private land, private business and more than one party.',
        ],
      },
      {
        label: 'The click',
        text: ["Mao proclaims the People's Republic, October 1, 1949."],
      },
      {
        label: 'What never came back',
        text: [
          'A choice of government. The Communist Party still holds sole power.',
        ],
      },
    ],
    sources: [
      { name: 'Mao Zedong', url: 'https://en.wikipedia.org/wiki/Mao_Zedong' },
    ],
  },
  'civil-rights-act': {
    kind: 'torch',
    title: 'Spark: civil and voting rights, 1964-1965',
    rows: [
      {
        label: 'Before',
        text: [
          'Segregation was law across the South, and in Mississippi under 7% of Black adults were registered to vote.',
        ],
      },
      {
        label: 'The spark',
        text: [
          'The Civil Rights Act of 1964 and the Voting Rights Act of 1965.',
        ],
      },
      {
        label: 'What it lit',
        text: ['By 1967 Black registration in Mississippi was about 60%.'],
      },
      {
        label: 'Who tried to put it out',
        text: [
          'State officials and troopers. Bloody Sunday at Selma came five months before the voting law.',
        ],
      },
    ],
    sources: [
      {
        name: 'Registration before and after, EPI',
        url: 'https://www.epi.org/chart/freedom-to-vote-figure-a-black-voter-registration-in-selected-southern-states-before-and-after-the-voting-rights-act-of-1965/',
      },
      {
        name: 'The Voting Rights Act, National Archives',
        url: 'https://www.archives.gov/milestone-documents/voting-rights-act',
      },
    ],
  },
  'great-society': {
    kind: 'ratchet',
    title: 'Click: the Great Society, 1965',
    rows: [
      {
        label: 'Before',
        text: [
          'Health care for the old and the poor fell mostly to families, charities and the states.',
        ],
      },
      {
        label: 'The click',
        text: ['Medicare and Medicaid, signed in July 1965.'],
      },
      {
        label: 'What never came back',
        text: [
          'Neither has been repealed. Medicare now covers about 68 million people and Medicaid about 66 million.',
        ],
      },
      {
        label: 'Passed down',
        text: [
          'In Norway, when the luck of which judge heard an appeal put a parent on disability benefits, the chance that their grown child went on them too rose by 6 points within five years, and by 12 within ten.',
        ],
      },
      {
        label: 'The other side',
        text: [
          "Counting the aid itself, economists at the American Enterprise Institute find poverty by Johnson's own standard fell from 19.5% in 1963 to 2.3% in 2017. The checks relieve. The question Johnson asked was whether they cure.",
        ],
      },
    ],
    sources: [
      {
        name: 'Medicare and Medicaid Act, National Archives',
        url: 'https://www.archives.gov/milestone-documents/medicare-and-medicaid-act',
      },
      {
        name: 'CMS Financial Report, 2025',
        url: 'https://www.cms.gov/files/document/cms-financial-report-fiscal-year-2025.pdf',
      },
      {
        name: 'Dahl, Kostøl and Mogstad, Family Welfare Cultures (NBER; QJE 2014)',
        url: 'https://www.nber.org/papers/w19237',
      },
      {
        name: "Burkhauser and others, Evaluating the Success of President Johnson's War on Poverty (NBER, 2019)",
        url: 'https://www.nber.org/papers/w26532',
      },
    ],
  },
  'regulatory-explosion': {
    kind: 'ratchet',
    title: 'Click: the regulators, 1970s',
    rows: [
      {
        label: 'Before',
        text: [
          'In 1960 the Federal Register, where new federal rules are printed, ran to about 14,000 pages.',
        ],
      },
      {
        label: 'The click',
        text: ['The EPA, OSHA and a run of new agencies in the early 1970s.'],
      },
      {
        label: 'What never came back',
        text: [
          'It passed 87,000 pages in 1980. Even in 2025, a year of cutting, it ran past 60,000.',
        ],
      },
    ],
    sources: [
      {
        name: 'Federal Register page counts, CEI',
        url: 'https://cei.org/publication/chapter-3-10kc-2026/',
      },
      { name: 'The chart and its source', url: '/sources#leviathan' },
    ],
  },
  'nixon-gold': {
    kind: 'ratchet',
    title: 'Click: the gold window, 1971',
    rows: [
      {
        label: 'Before',
        text: [
          'Foreign central banks could exchange dollars for gold at $35 an ounce.',
        ],
      },
      {
        label: 'Said at the time',
        text: [
          'Nixon: "I have directed Secretary Connally to suspend temporarily the convertibility of the dollar into gold or other reserve assets ..."',
        ],
      },
      { label: 'The click', text: ['Sunday evening, August 15, 1971.'] },
      {
        label: 'What never came back',
        text: [
          'The gold link. A dollar today buys about what 12 cents bought in 1971.',
        ],
      },
    ],
    sources: [
      {
        name: 'The address, American Presidency Project',
        url: 'https://www.presidency.ucsb.edu/documents/address-the-nation-outlining-new-economic-policy-the-challenge-peace',
      },
      {
        name: 'BLS inflation calculator',
        url: 'https://www.bls.gov/data/inflation_calculator.htm',
      },
    ],
  },
  'berlin-wall': {
    kind: 'torch',
    title: 'Spark: the Wall falls, 1989',
    rows: [
      {
        label: 'Before',
        text: ['A wall to keep people in. At least 140 people died at it.'],
      },
      {
        label: 'Called for',
        text: ['Reagan in Berlin, 1987: "Mr. Gorbachev, tear down this wall!"'],
      },
      {
        label: 'The spark',
        text: [
          'November 9, 1989: the border opens, and crowds climb the wall.',
        ],
      },
      {
        label: 'What it lit',
        text: [
          'Free elections across Eastern Europe, and a reunited Germany in 1990.',
        ],
      },
    ],
    sources: [
      {
        name: 'Victims at the Wall, ZZF Potsdam',
        url: 'https://zzf-potsdam.de/en/research/projects/victims-at-the-berlin-wall',
      },
      {
        name: 'The Brandenburg Gate speech, Reagan Library',
        url: 'https://www.reaganlibrary.gov/archives/speech/remarks-east-west-relations-brandenburg-gate-west-berlin',
      },
    ],
  },
  'patriot-act': {
    kind: 'ratchet',
    title: 'Click: the surveillance state, 2001',
    rows: [
      {
        label: 'Before',
        text: [
          'No Department of Homeland Security, no TSA, and private firms screened airline passengers.',
        ],
      },
      {
        label: 'The click',
        text: [
          'The Patriot Act, signed 45 days after the attacks, and an open-ended authorization to use military force.',
        ],
      },
      {
        label: 'What never came back',
        text: [
          'Bulk phone collection was ended in 2015 and one surveillance power lapsed in 2020. The department, the TSA and the 2001 war authorization are still here.',
        ],
      },
    ],
    sources: [
      {
        name: 'The 2001 authorization at 25, Lawfare',
        url: 'https://www.lawfaremedia.org/article/the-25th-anniversary-of-the-2001-aumf',
      },
      {
        name: 'Section 215 expired, EFF',
        url: 'https://www.eff.org/deeplinks/2020/12/section-215-expired-year-review-2020',
      },
    ],
  },
  bailouts: {
    kind: 'ratchet',
    title: 'Click: the bailouts, 2008',
    rows: [
      {
        label: 'Before',
        text: [
          "The Federal Reserve's holdings were under a tenth of the size of the economy.",
        ],
      },
      {
        label: 'The click',
        text: [
          'A $700 billion rescue fund, and the Fed began buying debt by the trillion.',
        ],
      },
      {
        label: 'What never came back',
        text: [
          'The holdings passed a quarter of the economy in 2014 and about $9 trillion in 2022. At the end of 2025 they were still about 22% of it.',
        ],
      },
    ],
    sources: [
      {
        name: "The Fed's balance sheet, Federal Reserve",
        url: 'https://www.federalreserve.gov/econres/notes/feds-notes/a-brief-illustrated-history-of-the-federal-reserves-balance-sheet-20260213.html',
      },
    ],
  },
  aca: {
    kind: 'ratchet',
    title: 'Click: the Affordable Care Act, 2010',
    rows: [
      {
        label: 'Before',
        text: ['Whether to buy health insurance was your own decision.'],
      },
      {
        label: 'The click',
        text: [
          'From 2014, most Americans had to have coverage or pay a penalty.',
        ],
      },
      {
        label: 'What never came back',
        text: [
          'Congress cut the penalty to zero in 2017, a partial unwinding. The law, its subsidies and the larger Medicaid remain.',
        ],
      },
    ],
    sources: [
      {
        name: 'The penalty, HealthCare.gov',
        url: 'https://www.healthcare.gov/fees/fee-for-not-being-covered/',
      },
    ],
  },
  covid: {
    kind: 'ratchet',
    title: 'Click: the emergency state, 2020',
    rows: [
      {
        label: 'Before',
        text: [
          'In fiscal 2019 the federal government spent about $4.4 trillion.',
        ],
      },
      {
        label: 'The click',
        text: ['Lockdowns, emergency orders and trillions in relief.'],
      },
      {
        label: 'What never came back',
        text: [
          'The national emergency ended in 2023. The spending level did not: about $7 trillion in fiscal 2025. Inflation explains part of that, not all.',
        ],
      },
    ],
    sources: [
      {
        name: 'Fiscal 2019, CBO',
        url: 'https://www.cbo.gov/publication/55824',
      },
      {
        name: 'Fiscal 2025, CBO',
        url: 'https://www.cbo.gov/system/files/2025-11/61307-MBR-FY25-final.pdf',
      },
    ],
  },
}
