<script setup lang="ts">
  /**
   * WHICH WAY IS UP? — the picture book, one square page after another, each
   * dressed in the site's own clothes: the era's ground and card, the
   * masthead with THE MARCH, the road coloured by freedom, the photographs.
   *
   * Words: text-files/Which-Way-Is-Up.txt. Dress: data/booklet.ts.
   * Print: node scripts/booklet-pdf.mjs (8.5in square plus 0.125in bleed).
   * Dev only: the draft is not part of the public site.
   */
  import { eras, type CommonMan } from '~/data/eras'
  import { images } from '~/data/images'
  import { MARCH, type Standing } from '~/data/march'
  import { bookletWords, PAGES, type Block } from '~/data/booklet'
  import { freedomColor } from '~/utils/freedom'
  import { typo } from '~/utils/typo'

  if (!import.meta.dev) {
    throw createError({ statusCode: 404, statusMessage: 'Page not found' })
  }

  useHead({ title: 'Which Way Is Up? — the booklet' })

  const STATUS: Record<Standing, string> = {
    slave: 'Slave',
    serf: 'Serf',
    subject: 'Subject',
    free: 'Free man',
    citizen: 'Citizen',
    party: 'Property of the Party',
  }

  /** the era's colours, for a page that wears them */
  function dress(eraId?: string) {
    const era = eras.find((e) => e.id === eraId)
    if (!era) return null
    const t = era.theme
    // the era's ground runs the height of a whole section, from the last
    // age's colour into the next one's: a page takes the middle of it
    const hex = t.bg.match(/#[0-9a-f]{6}/gi) ?? []
    const ground = `linear-gradient(180deg, ${hex[1] ?? hex[0]} 0%, ${hex[2] ?? hex[0]} 35%, ${hex[3] ?? hex[0]} 100%)`
    return {
      era,
      dark: /^#[c-f]/i.test(t.text),
      style: {
        background: ground,
        '--era-accent': t.accent,
        '--era-text': t.text,
        '--era-muted': t.muted,
        '--era-surface': t.surface ?? 'rgba(0,0,0,0.4)',
        '--era-chrome-accent': t.chromeAccent ?? t.accent,
      },
    }
  }

  function credit(key?: string) {
    const im = key ? images[key] : undefined
    return im ? `${im.artist}, ${im.license}` : ''
  }

  /** "No." in the state's red, "Yes." in liberty's blue */
  function tone(a: string) {
    if (/^no\b/i.test(a)) return 'no'
    if (/^yes\b/i.test(a)) return 'yes'
    return ''
  }

  const pages = computed(() =>
    bookletWords.map((w) => {
      const cfg = PAGES[w.n] ?? { layout: 'story' as const }
      const d = dress(cfg.era)
      const men: CommonMan[] = cfg.lit
        ? cfg.lit.map((figure) => ({
            figure,
            status: STATUS[figure],
            who: '',
            ruler: '',
          }))
        : (d?.era.commonMan ?? [])
      const paras = w.blocks.filter((b) => b.kind === 'p') as Extract<
        Block,
        { kind: 'p' }
      >[]
      const qa = w.blocks.find((b) => b.kind === 'qa') as
        Extract<Block, { kind: 'qa' }> | undefined
      const list = w.blocks.find((b) => b.kind === 'list') as
        Extract<Block, { kind: 'list' }> | undefined
      return {
        ...w,
        ...cfg,
        d,
        men,
        standing: [...new Set(men.map((m) => m.status))].join(' · '),
        paras,
        qa,
        list,
        img: cfg.image ? images[cfg.image] : undefined,
        credit: credit(cfg.image),
        road: freedomColor(cfg.freedom ?? 50),
      }
    })
  )

  /** every picture in the book, for the credits on the grown-ups' page */
  const credits = computed(() =>
    Object.values(PAGES)
      .map((p) => (p.image ? images[p.image] : undefined))
      .filter((im): im is NonNullable<typeof im> => !!im)
  )

  /** "Which way is up?", word by word from the state's red to liberty's blue */
  const UP_TONES = ['#e0605a', '#c46aa0', '#a07ad8', '#6f9cf0']

  /** the rising road on the cover and near the end: feet on the line */
  const ROAD = { x0: 40, y0: 790, x1: 820, y1: 400 }
  const roadY = (x: number) =>
    ROAD.y0 + ((x - ROAD.x0) / (ROAD.x1 - ROAD.x0)) * (ROAD.y1 - ROAD.y0)
  const walkers = (n: number, from = 150, step = 130) =>
    Array.from({ length: n }, (_, i) => {
      const x = from + i * step
      return { x, y: roadY(x) }
    })
</script>

<template>
  <div class="booklet">
    <section
      v-for="p in pages"
      :key="p.n"
      class="pg"
      :class="[p.layout, p.d && (p.d.dark ? 'is-dark' : 'is-light')]"
      :style="p.d?.style"
    >
      <!-- ═════════ the intro's blueprint: cover, questions, start, up, back ═════════ -->
      <template
        v-if="['cover', 'questions', 'start', 'up', 'back'].includes(p.layout)"
      >
        <div class="blueprint" aria-hidden="true" />

        <!-- COVER -->
        <template v-if="p.layout === 'cover'">
          <div class="cover-words">
            <p class="kicker gold">The long road to freedom</p>
            <h1 class="title">{{ p.paras[0]?.lines[0] }}</h1>
            <p class="sub">{{ p.paras[0]?.lines[1] }}</p>
          </div>
          <svg class="rising" viewBox="0 0 840 840" aria-hidden="true">
            <defs>
              <linearGradient id="road-c" x1="0" x2="1">
                <stop offset="0" stop-color="#a32626" />
                <stop offset="0.5" stop-color="#7a2f7a" />
                <stop offset="1" stop-color="#2b6fd6" />
              </linearGradient>
            </defs>
            <path
              :d="`M${ROAD.x0} ${ROAD.y0} L${ROAD.x1} ${ROAD.y1} L${ROAD.x1} 852 L${ROAD.x0 - 52} 852 Z`"
              fill="rgba(0,0,0,0.28)"
            />
            <line
              :x1="ROAD.x0 - 52"
              :y1="roadY(ROAD.x0 - 52)"
              :x2="ROAD.x1 + 32"
              :y2="roadY(ROAD.x1 + 32)"
              stroke="url(#road-c)"
              stroke-width="9"
              stroke-linecap="round"
            />
          </svg>
          <ManFigure
            v-for="(w, i) in walkers(5)"
            :key="i"
            :is="MARCH[i]!"
            class="walker"
            :style="{
              left: `${w.x}px`,
              top: `${w.y}px`,
              '--h': `${110 + i * 8}px`,
            }"
          />
        </template>

        <!-- THE THREE QUESTIONS -->
        <template v-else-if="p.layout === 'questions'">
          <div class="questions-page">
            <p class="belongs">
              {{ p.paras[0]?.lines[0]?.replace(/_+$/, '') }}
              <span class="write-line" />
            </p>
            <p class="lead">{{ p.paras[1]?.lines[0] }}</p>
            <ol class="three">
              <li v-for="(it, i) in p.qa?.items" :key="i">
                <span class="num">{{ i + 1 }}</span>{{ it.q }}
              </li>
            </ol>
          </div>
        </template>

        <!-- THE START OF THE WALK -->
        <template v-else-if="p.layout === 'start'">
          <div class="start-words">
            <p
              v-for="(l, i) in p.paras[0]?.lines"
              :key="i"
              :class="{ big: i === 0 }"
            >
              {{ typo(l) }}
            </p>
          </div>
          <div class="start-road">
            <div class="start-march">
              <ManFigure
                v-for="(s, i) in MARCH"
                :key="s"
                :is="s"
                :class="i === 0 ? 'lit' : 'dim'"
              />
            </div>
            <div class="bar" />
            <div class="ruler">
              <span>3500 BC</span><span>2000 BC</span><span>1 AD</span
              ><span>1000 AD</span><span>Today</span>
            </div>
            <p class="you-tag">↑ You</p>
          </div>
        </template>

        <!-- WHICH WAY IS UP? -->
        <template v-else-if="p.layout === 'up'">
          <div class="up-words">
            <p v-for="(l, i) in p.paras[0]?.lines" :key="i">{{ typo(l) }}</p>
            <h2 class="title up-title">
              <span
                v-for="(word, i) in (p.paras[1]?.lines[0] ?? '').split(' ')"
                :key="i"
                :style="{ color: UP_TONES[i % UP_TONES.length] }"
                >{{ (i ? '\u00a0' : '') + word }}</span
              >
            </h2>
          </div>
          <svg class="rising" viewBox="0 0 840 840" aria-hidden="true">
            <defs>
              <linearGradient id="road-u" x1="0" x2="1">
                <stop offset="0" stop-color="#a32626" />
                <stop offset="0.5" stop-color="#7a2f7a" />
                <stop offset="1" stop-color="#2b6fd6" />
              </linearGradient>
            </defs>
            <path
              :d="`M${ROAD.x0} ${ROAD.y0} L${ROAD.x1} ${ROAD.y1} L${ROAD.x1} 852 L${ROAD.x0 - 52} 852 Z`"
              fill="rgba(0,0,0,0.28)"
            />
            <line
              :x1="ROAD.x0 - 52"
              :y1="roadY(ROAD.x0 - 52)"
              :x2="ROAD.x1 + 32"
              :y2="roadY(ROAD.x1 + 32)"
              stroke="url(#road-u)"
              stroke-width="9"
              stroke-linecap="round"
            />
          </svg>
          <ManFigure
            v-for="(w, i) in walkers(5, 120, 118)"
            :key="i"
            :is="MARCH[i]!"
            class="walker"
            :style="{
              left: `${w.x}px`,
              top: `${w.y}px`,
              '--h': `${96 + i * 7}px`,
            }"
          />
          <!-- and the one who turned round -->
          <ManFigure
            is="party"
            class="walker party"
            :style="{
              left: `${730}px`,
              top: `${roadY(730)}px`,
              '--h': '128px',
            }"
          />
        </template>

        <!-- BACK COVER -->
        <template v-else>
          <div class="back-words">
            <p class="lead">{{ p.paras[0]?.lines[0] }}</p>
            <p class="lead small">{{ p.paras[0]?.lines[1] }}</p>
            <ol class="three">
              <li v-for="(it, i) in p.qa?.items" :key="i">
                <span class="num">{{ i + 1 }}</span>{{ it.q }}
              </li>
            </ol>
            <div class="back-march">
              <ManFigure v-for="s in MARCH" :key="s" :is="s" class="lit" />
            </div>
            <p class="url">{{ p.paras[1]?.lines[0] }}</p>
          </div>
        </template>
      </template>

      <!-- ═════════ an era page ═════════ -->
      <template v-else-if="p.layout === 'story'">
        <div
          v-if="p.d?.era.theme.texture"
          class="texture"
          :style="{ background: p.d.era.theme.texture }"
        />

        <header class="mast">
          <span class="m-name">{{ p.d?.era.name }}</span>
          <span class="m-sub">
            <span class="m-dates">{{ p.d?.era.dates }}</span>
            <span class="m-man">
              <ManMarch class="m-march" :men="p.men" />
              <span>the common man: {{ p.standing }}</span>
            </span>
          </span>
        </header>

        <div class="road" :style="{ background: p.road }" />
        <span class="year">{{ p.year }}</span>

        <div class="body">
          <figure v-if="p.img" class="plate">
            <img
              :src="p.img.src"
              alt=""
              :style="{ objectPosition: p.focus ?? 'center' }"
            />
            <figcaption>{{ p.credit }}</figcaption>
          </figure>
          <figure v-else-if="p.figure" class="plate figure-plate">
            <ManFigure :is="p.figure" class="big-figure" />
          </figure>

          <div class="card">
            <span class="dot" :style="{ background: p.road }" />
            <span class="connector" :style="{ background: p.road }" />
            <p v-if="p.label" class="kicker">{{ p.label }}</p>
            <template v-for="(b, i) in p.blocks" :key="i">
              <p v-if="b.kind === 'p'" class="story-text">
                <span v-for="(l, j) in b.lines" :key="j" class="line">{{
                  typo(l)
                }}</span>
              </p>
              <dl v-else-if="b.kind === 'qa'" class="qa">
                <div v-for="(it, k) in b.items" :key="k">
                  <dt>{{ it.q }}</dt>
                  <dd :class="tone(it.a)">
                    <template v-if="it.a">{{ it.a }}</template>
                    <span v-else class="write-line" />
                  </dd>
                </div>
              </dl>
            </template>
          </div>
        </div>
        <span class="folio">{{ p.n }}</span>
      </template>

      <!-- ═════════ for grown-ups: the sources page ═════════ -->
      <template v-else>
        <div class="grown">
          <h2 class="g-title">For grown-ups</h2>
          <p v-for="(para, i) in p.paras.slice(0, 1)" :key="i" class="g-lead">
            {{ para.lines.join(' ') }}
          </p>
          <ul class="g-list">
            <li v-for="(it, i) in p.list?.items" :key="i">{{ typo(it) }}</li>
          </ul>
          <p v-for="(para, i) in p.paras.slice(1)" :key="'x' + i" class="g-url">
            {{ para.lines.join(' ') }}
          </p>
          <div class="g-credits">
            <p class="g-kick">Pictures</p>
            <p>
              <span v-for="(im, i) in credits" :key="i">
                {{ im.title.replace(/\s*\($/, '') }} — {{ im.artist }} ({{
                  im.license
                }}).
              </span>
              All from Wikimedia Commons.
            </p>
          </div>
        </div>
        <span class="folio">{{ p.n }}</span>
      </template>
    </section>
  </div>
</template>

<style>
  /* the printed page: 8.5in square, plus 0.125in of bleed on every side */
  @page {
    size: 8.75in 8.75in;
    margin: 0;
  }
  @media print {
    html,
    body {
      background: none !important;
    }
  }
</style>

<style scoped>
  .booklet {
    /* 96 CSS px to the inch: a page is 840px, the trim 816px, the bleed 12px */
    --page: 8.75in;
    --bleed: 0.125in;
    --safe: calc(var(--bleed) + 0.45in);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 40px;
    padding: 40px 0;
    background: #2a2a2e;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  @media print {
    .booklet {
      gap: 0;
      padding: 0;
      background: none;
    }
  }
  .pg {
    position: relative;
    isolation: isolate;
    overflow: hidden;
    width: var(--page);
    height: var(--page);
    flex: none;
    break-after: page;
  }
  .pg:last-child {
    break-after: auto;
    color: var(--cream-text);
    font-family: var(--font-body);
  }
  p {
    margin: 0;
  }
  .texture {
    position: absolute;
    inset: 0;
    z-index: -1;
    pointer-events: none;
  }
  .kicker {
    font-family: var(--font-ui);
    font-size: 15px;
    font-weight: 700;
    letter-spacing: 0.3em;
    text-transform: uppercase;
    color: var(--era-muted);
  }
  .kicker.gold {
    color: var(--gold);
  }
  .folio {
    position: absolute;
    bottom: calc(var(--bleed) + 0.22in);
    right: calc(var(--bleed) + 0.3in);
    font-family: var(--font-ui);
    font-size: 15px;
    font-weight: 700;
    letter-spacing: 0.1em;
    color: var(--era-muted, #b9b7b0);
    opacity: 0.8;
  }

  /* ═════════ the intro's blueprint ═════════ */
  .cover,
  .questions,
  .start,
  .up,
  .back {
    background:
      radial-gradient(
        ellipse 70% 55% at 8% 96%,
        rgba(163, 32, 32, 0.42),
        transparent 70%
      ),
      radial-gradient(
        ellipse 60% 60% at 92% 8%,
        rgba(43, 95, 208, 0.36),
        transparent 70%
      ),
      linear-gradient(180deg, #16141a 0%, #171412 100%);
    text-align: center;
  }
  .blueprint {
    position: absolute;
    inset: 0;
    z-index: -1;
    background:
      repeating-linear-gradient(
        0deg,
        rgba(190, 200, 255, 0.11) 0 1px,
        transparent 1px 80px
      ),
      repeating-linear-gradient(
        90deg,
        rgba(190, 200, 255, 0.11) 0 1px,
        transparent 1px 80px
      ),
      repeating-linear-gradient(
        0deg,
        rgba(190, 200, 255, 0.045) 0 1px,
        transparent 1px 16px
      ),
      repeating-linear-gradient(
        90deg,
        rgba(190, 200, 255, 0.045) 0 1px,
        transparent 1px 16px
      );
    background-position: 20px 20px;
    -webkit-mask-image: radial-gradient(
      ellipse 62% 58% at 50% 48%,
      #000 30%,
      rgba(0, 0, 0, 0.5) 62%,
      transparent 100%
    );
    mask-image: radial-gradient(
      ellipse 62% 58% at 50% 48%,
      #000 30%,
      rgba(0, 0, 0, 0.5) 62%,
      transparent 100%
    );
  }
  .title {
    margin: 0;
    font-family: var(--font-headline);
    font-size: 112px;
    font-weight: 700;
    line-height: 0.95;
    letter-spacing: 0.01em;
    color: var(--cream);
  }
  .sub {
    margin-top: 18px;
    font-size: 30px;
    color: var(--cream-text);
    opacity: 0.9;
  }
  .cover-words {
    position: absolute;
    top: calc(var(--safe) + 0.25in);
    left: 0;
    right: 0;
  }
  .cover-words .kicker {
    margin-bottom: 22px;
    font-size: 17px;
  }
  .rising {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    z-index: 0;
  }
  .walker {
    position: absolute;
    z-index: 1;
    height: var(--h);
    translate: -50% calc(-100% + var(--h) * 0.045);
    color: var(--cream);
    filter: drop-shadow(0 6px 10px rgba(0, 0, 0, 0.45));
  }
  .walker.party {
    color: #e0564e;
  }

  .questions-page {
    position: absolute;
    inset: var(--safe);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }
  .belongs {
    display: flex;
    align-items: baseline;
    gap: 14px;
    font-size: 24px;
    color: var(--cream-text);
  }
  .belongs .write-line {
    width: 300px;
  }
  .write-line {
    display: inline-block;
    height: 0;
    border-bottom: 2px solid currentColor;
    opacity: 0.6;
  }
  .lead {
    margin-top: 110px;
    font-size: 26px;
    color: var(--cream-text);
  }
  .three {
    margin: 34px 0 0;
    padding: 0;
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .three li {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 22px;
    font-family: var(--font-headline);
    font-size: 64px;
    font-weight: 700;
    line-height: 1;
    color: var(--cream);
  }
  .num {
    display: grid;
    place-items: center;
    width: 50px;
    height: 50px;
    border: 2px solid var(--gold);
    border-radius: 50%;
    font-size: 28px;
    color: var(--gold);
    translate: 0 -2px;
  }

  .start-words {
    position: absolute;
    top: calc(var(--safe) + 0.35in);
    left: var(--safe);
    right: var(--safe);
    font-size: 32px;
    line-height: 1.5;
  }
  .start-words .big {
    margin-bottom: 10px;
    font-family: var(--font-headline);
    font-size: 80px;
    font-weight: 700;
    line-height: 1;
    color: var(--cream);
  }
  .start-road {
    position: absolute;
    left: var(--safe);
    right: var(--safe);
    bottom: calc(var(--safe) + 0.55in);
  }
  .ruler {
    display: flex;
    justify-content: space-between;
    margin-top: 10px;
    font-family: var(--font-ui);
    font-size: 15px;
    font-weight: 600;
    letter-spacing: 0.16em;
    color: #b9b7b0;
  }
  .bar {
    height: 22px;
    border-radius: 3px;
    background: linear-gradient(
      90deg,
      #3d0d0d 0%,
      #5e1414 55%,
      #781a1a 80%,
      #7a2f7a 90%,
      #2b6fd6 100%
    );
    box-shadow:
      0 0 0 1px rgba(255, 255, 255, 0.08),
      0 10px 30px rgba(0, 0, 0, 0.5);
  }
  .start-march {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    height: 170px;
    margin-bottom: 4px;
    padding: 0 4px;
  }
  .start-march > * {
    height: 100%;
  }
  .start-march > .lit {
    color: var(--cream);
    filter: drop-shadow(0 6px 10px rgba(0, 0, 0, 0.5));
  }
  .start-march > .dim {
    height: 62%;
    color: #b9b7b0;
    opacity: 0.25;
  }
  .you-tag {
    margin-top: 14px;
    text-align: left;
    font-family: var(--font-headline);
    font-size: 28px;
    font-weight: 700;
    color: var(--gold);
  }

  .up-words {
    position: absolute;
    top: calc(var(--safe) + 0.1in);
    left: var(--safe);
    right: var(--safe);
    text-align: left;
    font-size: 27px;
    line-height: 1.5;
  }
  /* coloured word by word, red to blue: a gradient clipped to text does not
     survive the trip into Affinity */
  .up-title {
    margin-top: 26px;
    font-size: 96px;
  }

  .back-words {
    position: absolute;
    inset: var(--safe);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }
  .back-words .lead {
    margin-top: 0;
    font-family: var(--font-headline);
    font-size: 44px;
    font-weight: 700;
    color: var(--cream);
  }
  .back-words .lead.small {
    margin-top: 26px;
    font-family: var(--font-body);
    font-size: 24px;
    font-weight: 400;
    color: var(--cream-text);
  }
  .back-words .three li {
    font-size: 52px;
  }
  .back-march {
    display: flex;
    align-items: flex-end;
    gap: 16px;
    height: 76px;
    margin-top: 60px;
  }
  .back-march > * {
    height: 100%;
    color: var(--cream);
  }
  .url {
    margin-top: 40px;
    font-family: var(--font-ui);
    font-size: 22px;
    font-weight: 600;
    letter-spacing: 0.12em;
    color: var(--gold);
  }

  /* ═════════ an era page ═════════ */
  .mast {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    padding: calc(var(--bleed) + 0.3in) 0.6in 0.22in;
    background: rgba(8, 7, 6, 0.86);
    box-shadow: 0 6px 22px rgba(0, 0, 0, 0.5);
    text-align: center;
    z-index: 3;
  }
  .m-name {
    font-family: var(--font-headline);
    font-size: 46px;
    font-weight: 700;
    line-height: 1.05;
    letter-spacing: 0.03em;
    color: var(--cream);
  }
  .m-sub {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 2px 26px;
    font-family: var(--font-ui);
    font-size: 17px;
    font-weight: 500;
    letter-spacing: 0.16em;
    text-transform: uppercase;
  }
  .m-dates {
    color: var(--era-chrome-accent);
  }
  .m-man {
    display: inline-flex;
    align-items: center;
    gap: 0.7em;
    color: #b9b7b0;
  }
  .m-march {
    translate: 0 -0.14em;
  }

  /* the road down the left, as on a phone */
  .road {
    position: absolute;
    left: calc(var(--bleed) + 0.62in);
    top: 1.2in;
    bottom: 0;
    width: 7px;
    translate: -50% 0;
    border-radius: 3px;
    opacity: 0.9;
  }
  .year {
    position: absolute;
    left: calc(var(--bleed) + 0.62in);
    top: 1.62in;
    translate: -50% 0;
    padding: 6px 10px 5px;
    background: #050404;
    border-radius: 3px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
    font-family: var(--font-headline);
    font-size: 21px;
    font-weight: 700;
    line-height: 1;
    white-space: nowrap;
    color: var(--cream);
    z-index: 2;
  }

  .body {
    position: absolute;
    top: 1.75in;
    bottom: calc(var(--safe) + 0.1in);
    left: calc(var(--bleed) + 1.12in);
    right: var(--safe);
    display: flex;
    flex-direction: column;
    gap: 26px;
  }
  .plate {
    flex: 1 1 0;
    min-height: 1.6in;
    margin: 0 10px;
    padding: 8px;
    display: flex;
    flex-direction: column;
    background: var(--era-surface);
    border: 1px solid color-mix(in srgb, var(--era-accent) 45%, transparent);
    border-radius: 3px;
    box-shadow: 0 12px 28px rgba(0, 0, 0, 0.4);
    rotate: -1.1deg;
  }
  .plate img {
    flex: 1 1 0;
    min-height: 0;
    width: 100%;
    object-fit: cover;
    filter: sepia(0.08);
    border-radius: 2px;
  }
  .plate figcaption {
    padding-top: 5px;
    text-align: right;
    font-family: var(--font-ui);
    font-size: 10px;
    letter-spacing: 0.06em;
    color: var(--era-muted);
  }
  .figure-plate {
    align-items: center;
    justify-content: center;
    padding: 24px;
  }
  .big-figure {
    height: 100%;
    max-height: 3in;
    color: var(--era-muted);
    opacity: 0.85;
  }

  .card {
    position: relative;
    flex: none;
    padding: 22px 28px 22px;
    background: var(--era-surface);
    border: 1px solid color-mix(in srgb, var(--era-accent) 30%, transparent);
    border-left: 4px solid var(--era-accent);
    border-radius: 8px;
    box-shadow: 0 10px 26px rgba(0, 0, 0, 0.22);
    color: var(--era-text);
  }
  /* the dot on the road, and the line that ties the card to it */
  .dot {
    position: absolute;
    left: calc(-0.5in - 4px);
    top: 26px;
    width: 22px;
    height: 22px;
    translate: -50% 0;
    border-radius: 50%;
    border: 3px solid rgba(255, 255, 255, 0.7);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.35);
  }
  .connector {
    position: absolute;
    left: calc(-0.5in - 4px);
    top: 36px;
    width: calc(0.5in + 4px);
    height: 2px;
    z-index: -1;
  }
  .card .kicker {
    margin-bottom: 8px;
  }
  .story-text {
    font-size: 25px;
    line-height: 1.42;
  }
  .story-text + .story-text {
    margin-top: 10px;
  }
  .qa + .story-text {
    margin-top: 16px;
  }
  .line {
    display: block;
  }
  .qa {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 18px;
    margin: 18px 0 0;
    padding-top: 14px;
    border-top: 1px solid color-mix(in srgb, var(--era-accent) 28%, transparent);
  }
  .qa dt {
    font-family: var(--font-ui);
    font-size: 14px;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--era-muted);
  }
  .qa dd {
    margin: 3px 0 0;
    font-family: var(--font-display);
    font-size: 29px;
    font-weight: 700;
    line-height: 1.05;
    color: var(--era-text);
  }
  .qa dd .write-line {
    width: 100%;
    margin-top: 26px;
  }
  .is-light .qa dd.no {
    color: #a32626;
  }
  .is-light .qa dd.yes {
    color: #2458b8;
  }
  .is-dark .qa dd.no {
    color: #ef7a72;
  }
  .is-dark .qa dd.yes {
    color: #8fb4f0;
  }

  /* ═════════ for grown-ups ═════════ */
  .grownups {
    background: linear-gradient(180deg, #16141a 0%, #121014 100%);
  }
  .grown {
    position: absolute;
    inset: var(--safe);
    display: flex;
    flex-direction: column;
  }
  .g-title {
    margin: 4px 0 14px;
    font-family: var(--font-headline);
    font-size: 54px;
    font-weight: 700;
    line-height: 1;
    color: var(--cream);
  }
  .g-lead {
    font-size: 19px;
    line-height: 1.5;
  }
  .g-list {
    margin: 16px 0 0;
    padding: 0;
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 7px;
    font-size: 15.5px;
    line-height: 1.45;
  }
  .g-list li {
    position: relative;
    padding-left: 20px;
  }
  .g-list li::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0.62em;
    width: 9px;
    height: 2px;
    background: var(--gold);
  }
  .g-url {
    margin-top: 16px;
    font-family: var(--font-ui);
    font-size: 17px;
    font-weight: 600;
    letter-spacing: 0.06em;
    color: var(--gold);
  }
  .g-credits {
    margin-top: auto;
    padding-top: 12px;
    border-top: 1px solid rgba(255, 255, 255, 0.12);
    font-size: 10.5px;
    line-height: 1.4;
    color: #b9b7b0;
  }
  .g-kick {
    margin-bottom: 3px;
    font-family: var(--font-ui);
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.24em;
    text-transform: uppercase;
    color: var(--gold);
  }
</style>
