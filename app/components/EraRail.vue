<script setup lang="ts">
  import { eras } from '~/data/eras'
  import { foundingTexts } from '~/data/founding'

  const props = defineProps<{ activeEra: string }>()

  const { hovered, picked, picks, point, unpoint, flash } = useEraPick()

  interface RailItem {
    id: string
    label: string
    targetId: string
    accent: string
    bg: string
    heroImage?: string
    /** not an age of history: the introduction and the closing sections */
    chapter?: boolean
    /** an age's span, for the phone's menu: "3500–800 BC" */
    years?: string
  }

  const yearSpan = (s: number, e: number) =>
    e <= 0 ? `${-s}–${-e} BC` : s < 0 ? `${-s} BC–AD ${e}` : `${s}–${e}`

  /**
   * The rail runs in page order: Intro at the top, the eras, then the
   * closing sections down to the Fight for Freedom — a plain list of names
   * between hairlines, the current one filled with its era's colour.
   */
  const railItems: RailItem[] = [
    {
      id: 'intro',
      chapter: true,
      label: 'Intro',
      targetId: 'intro',
      accent: '#d4a13a',
      bg: 'linear-gradient(135deg, #1d1a22 0%, #2b2420 100%)',
    },
    ...eras.map((era) => ({
      id: era.id,
      label: era.short,
      targetId: `era-${era.id}`,
      accent: era.theme.chromeAccent ?? era.theme.accent,
      bg: era.theme.bg,
      heroImage: era.theme.heroImage,
      years: yearSpan(era.start, era.end),
    })),
    {
      id: 'spectrum',
      chapter: true,
      label: 'Dueling Spectrums',
      targetId: 'spectrum',
      accent: '#e05252',
      bg: 'linear-gradient(135deg, #101426 0%, #3a1010 100%)',
    },
    {
      id: 'leviathan',
      chapter: true,
      label: 'The Leviathan',
      targetId: 'leviathan',
      accent: '#e0703a',
      bg: 'linear-gradient(135deg, #1a0f0c 0%, #3a1608 100%)',
    },
    {
      id: 'reckoning',
      chapter: true,
      label: 'The Reckoning',
      targetId: 'reckoning',
      accent: '#c8362a',
      bg: '',
    },
    {
      id: 'dream',
      chapter: true,
      label: 'Dream of Freedom',
      targetId: 'dream',
      accent: '#d4a13a',
      bg: 'linear-gradient(135deg, #160f11 0%, #11141e 100%)',
    },
    {
      id: 'fight',
      chapter: true,
      label: 'Fight for Freedom',
      targetId: 'fight',
      accent: '#7aa8f0',
      bg: 'linear-gradient(135deg, #151321 0%, #171412 100%)',
    },
  ]

  /**
   * Under the Fight for Freedom, the three founding texts: each opens its
   * sheet at once, from anywhere on the page, with a thumb of its parchment.
   */
  const { openFounding } = useFounding()
  const docs = foundingTexts.map((t) => ({
    id: t.id,
    name: t.name,
    year: t.year,
    label: t.short.replace(/^the /, ''),
    icon: `/images/history/doc-${t.id}-icon.webp`,
  }))

  /**
   * On a phone the strip shows only a few names at a time, so the year at
   * its left is also a button: it opens every section on one screen, the one
   * being read lit, like a book's contents. Close with the pill or Escape.
   */
  const menu = ref<HTMLDialogElement | null>(null)
  const { $track } = useNuxtApp()
  const ages = railItems.filter((i) => !i.chapter || i.id === 'intro')
  const closing = railItems.filter((i) => i.chapter && i.id !== 'intro')
  function openMenu() {
    menu.value?.showModal()
    menu.value?.querySelector('.menu-body')?.scrollTo(0, 0)
    $track?.('act', 'menu')
  }
  function closeMenu() {
    menu.value?.close()
  }
  function pick(item: RailItem) {
    closeMenu()
    jumpTo(item)
  }
  function pickDoc(id: string) {
    closeMenu()
    openFounding(id)
  }

  function toTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function jumpTo(item: RailItem) {
    picked.value = null
    document
      .getElementById(item.targetId)
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  /**
   * On a phone the rail is a strip along the bottom that scrolls sideways, so
   * the active era has to be brought into view by hand. Only the strip's own
   * scrollLeft is touched — scrollIntoView would be free to move the page.
   */
  const stripEl = ref<HTMLElement | null>(null)
  function showInStrip(box: HTMLElement | null | undefined) {
    const strip = stripEl.value
    if (!strip || !box || strip.scrollWidth <= strip.clientWidth) return
    strip.scrollTo({
      left: box.offsetLeft - (strip.clientWidth - box.offsetWidth) / 2,
      behavior: 'smooth',
    })
  }
  watch(
    () => props.activeEra,
    async (id) => {
      // arrived: the half-selection has done its job
      if (picked.value === id) picked.value = null
      await nextTick()
      showInStrip(stripEl.value?.querySelector<HTMLElement>('.rail-box.active'))
    }
  )

  /* an era chosen on the introduction's time bar flashes here */
  watch(picks, async () => {
    await nextTick()
    const box = stripEl.value?.querySelector<HTMLElement>(
      `[data-rail="${picked.value}"]`
    )
    if (!box) return
    showInStrip(box)
    flash(box, box.style.getPropertyValue('--rail-accent'))
  })
</script>

<template>
  <!-- The rail owns its own column (--rail-w) or, on a phone, its own strip
       (--rail-h). The page reserves that space, so nothing runs under it. -->
  <nav class="era-rail" aria-label="Era navigation">
    <div class="rail-head">
      <slot />
      <!-- on a phone: the year opens every section -->
      <span class="menu-glyph" aria-hidden="true"><i /><i /><i /></span>
      <button
        type="button"
        class="menu-btn"
        aria-label="All sections"
        aria-haspopup="dialog"
        @click="openMenu"
      />
    </div>
    <div ref="stripEl" class="rail-list">
      <button
        v-for="item in railItems"
        :key="item.id"
        class="rail-box"
        :data-rail="item.id"
        :class="{
          chapter: item.chapter,
          active: activeEra === item.id,
          lit: hovered === item.id,
          picked: picked === item.id && activeEra !== item.id,
        }"
        :aria-current="activeEra === item.id ? 'true' : undefined"
        :style="{ '--rail-accent': item.accent }"
        @click="jumpTo(item)"
        @pointerenter="point(item.id, $event)"
        @pointerleave="unpoint"
        @focus="point(item.id, $event)"
        @blur="unpoint"
      >
        {{ item.label }}
      </button>
      <a
        v-for="d in docs"
        :key="d.id"
        :href="`/${d.id}`"
        class="rail-doc"
        :aria-label="`Read ${d.name}`"
        @click.prevent="openFounding(d.id)"
      >
        <img :src="d.icon" width="48" height="60" alt="" />
        {{ d.label }}
      </a>
    </div>
    <!-- always present, so the list above it never shifts -->
    <button
      class="to-top"
      :class="{ idle: !activeEra || activeEra === 'intro' }"
      title="Back to the top"
      @click="toTop"
    >
      <span aria-hidden="true">▲</span> Top
    </button>

    <dialog ref="menu" class="rail-menu" aria-label="All sections">
      <div class="menu-body">
        <p class="menu-kicker">5,500 years</p>
        <button
          v-for="item in ages"
          :key="item.id"
          type="button"
          class="menu-row"
          :class="{ active: activeEra === item.id }"
          :aria-current="activeEra === item.id ? 'true' : undefined"
          @click="pick(item)"
        >
          <i
            class="bar"
            :class="{ swatch: item.id === 'intro' }"
            :style="{
              background: item.id === 'intro' ? undefined : item.accent,
            }"
          />
          <b>{{ item.label }}</b>
          <span v-if="item.years" class="aside">{{ item.years }}</span>
        </button>

        <p class="menu-kicker">The closing</p>
        <button
          v-for="item in closing"
          :key="item.id"
          type="button"
          class="menu-row"
          :class="{ active: activeEra === item.id }"
          :aria-current="activeEra === item.id ? 'true' : undefined"
          @click="pick(item)"
        >
          <i class="bar" :style="{ background: item.accent }" />
          <b>{{ item.label }}</b>
        </button>

        <p class="menu-kicker">The founding texts</p>
        <button
          v-for="d in docs"
          :key="d.id"
          type="button"
          class="menu-row"
          @click="pickDoc(d.id)"
        >
          <img :src="d.icon" width="48" height="60" alt="" />
          <b>{{ d.name }}</b>
          <span class="aside">{{ d.year }}</span>
        </button>
      </div>
      <button type="button" class="menu-close" @click="closeMenu">Close</button>
    </dialog>
  </nav>
</template>

<style scoped>
  .era-rail {
    position: fixed;
    top: 0;
    left: 0;
    bottom: 0;
    width: var(--rail-w);
    z-index: 50;
    display: flex;
    flex-direction: column;
    /* the frame carries the colour of the age being read (see app.vue) */
    background: color-mix(in srgb, var(--chrome-accent) 9%, #1b1413);
    box-shadow: 6px 0 22px rgba(0, 0, 0, 0.45);
  }
  .rail-list {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    overflow-y: hidden;
    scrollbar-width: none;
  }
  .rail-list::-webkit-scrollbar {
    display: none;
  }

  /* a name between two hairlines — nothing else */
  .rail-box {
    flex: 1 1 0;
    min-height: 0;
    width: 100%;
    padding: clamp(0.06rem, 0.32vh, 0.18rem) 0.1rem;
    border: none;
    border-top: 1px solid rgba(255, 255, 255, 0.2);
    background: none;
    font-family: 'Khand', var(--font-ui);
    font-weight: 500;
    font-size: clamp(0.7rem, 1.32vh, 0.92rem);
    line-height: 0.92;
    letter-spacing: 0.07em;
    text-transform: uppercase;
    color: var(--cream);
    cursor: pointer;
    transition:
      background 0.4s ease,
      color 0.3s ease;
  }
  .rail-box:last-child,
  .rail-doc:last-child {
    border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  }

  /* the founding texts, tucked under the Fight for Freedom: smaller rows,
     a blue thread down their left, a thumb of each parchment. They keep
     their own height, room above and below; the rows above share the rest */
  .rail-doc {
    flex: none;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    gap: 0.42rem;
    width: 100%;
    padding: 0.28rem 0.35rem 0.28rem 0.75rem;
    border: none;
    border-top: 1px solid rgba(150, 185, 255, 0.14);
    background: #0c1220;
    box-shadow: inset 3px 0 0 rgba(122, 168, 240, 0.5);
    font-family: 'Khand', var(--font-ui);
    font-weight: 500;
    font-size: clamp(0.7rem, 1.3vh, 0.88rem);
    line-height: 1;
    letter-spacing: 0.03em;
    text-align: left;
    text-decoration: none;
    color: #c9d6f2;
    cursor: pointer;
    transition:
      background 0.3s ease,
      color 0.3s ease;
  }
  .rail-doc img {
    flex: none;
    width: 0.72rem;
    height: 0.9rem;
    border-radius: 1px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.6);
  }
  .rail-doc:hover,
  .rail-doc:focus-visible {
    background: #1b2a4a;
    color: var(--cream);
    outline: none;
  }

  /* the introduction and the closing sections are not ages of history: deep
     blue, gold, and spoken rather than SHOUTED */
  .rail-box.chapter {
    background: #111b31;
    border-top-color: rgba(150, 185, 255, 0.22);
    font-weight: 600;
    font-size: clamp(0.78rem, 1.55vh, 1.05rem);
    letter-spacing: 0.03em;
    text-transform: none;
    color: var(--cream);
  }
  /* the closing sections, lighter and a shade smaller than the Intro */
  .rail-box.chapter:not([data-rail='intro']) {
    font-weight: 500;
    font-size: clamp(0.74rem, 1.45vh, 0.98rem);
  }
  /* a heavier white rule where the history starts and where it ends */
  .rail-box.chapter + .rail-box:not(.chapter),
  .rail-box:not(.chapter) + .rail-box.chapter {
    border-top: 2px solid var(--cream);
  }

  .rail-box:hover {
    background: rgba(255, 255, 255, 0.06);
  }
  .rail-box.chapter:hover {
    background: #1b2a4a;
  }
  /* Intro is a swatch of the introduction itself: its ruled lines on its
     red-to-blue ground */
  .rail-box.chapter[data-rail='intro'] {
    background:
      repeating-linear-gradient(
        90deg,
        rgba(190, 200, 255, 0.13) 0 1px,
        transparent 1px 0.7rem
      ),
      repeating-linear-gradient(
        0deg,
        rgba(190, 200, 255, 0.13) 0 1px,
        transparent 1px 0.7rem
      ),
      radial-gradient(
        ellipse 90% 150% at 0% 100%,
        rgba(163, 32, 32, 0.8),
        transparent 72%
      ),
      radial-gradient(
        ellipse 85% 140% at 100% 0%,
        rgba(43, 95, 208, 0.7),
        transparent 72%
      ),
      #17141a;
  }
  .rail-box.chapter[data-rail='intro']:hover {
    filter: brightness(1.25);
  }
  .rail-box.chapter[data-rail='intro'].active {
    box-shadow: inset 0 0 0 2px var(--gold);
    color: var(--cream);
  }

  /* pointed at, here or on the time bar */
  .rail-box.lit:not(.chapter) {
    background: color-mix(in srgb, var(--rail-accent) 30%, #1b1413);
    color: var(--cream);
  }
  /* chosen on the time bar, not yet gone to: half-selected */
  .rail-box.picked {
    background: color-mix(in srgb, var(--rail-accent) 20%, #1b1413);
    box-shadow: inset 0 0 0 2px var(--rail-accent);
    color: var(--cream);
  }
  .rail-box.active {
    background: color-mix(in srgb, var(--rail-accent) 38%, #2a0500);
    color: var(--cream);
  }

  /* back to the top — at the foot of the rail's own column. With the year at
     its head it makes a pair of black end caps, unlike anything between */
  .to-top {
    flex: none;
    width: 100%;
    padding: clamp(0.4rem, 1.1vh, 0.68rem) 0.15rem;
    border: none;
    background: #050404;
    font-family: var(--font-ui);
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 0.24em;
    text-transform: uppercase;
    color: var(--cream);
    cursor: pointer;
    transition:
      background 0.3s ease,
      color 0.3s ease,
      opacity 0.4s ease;
  }
  .to-top:hover {
    background: #1d1a17;
  }
  /* at the top already: still there, just quiet */
  .to-top.idle {
    color: #6f6b62;
  }

  /* the phone's menu button and its sign: not on a wide screen */
  .menu-btn,
  .menu-glyph {
    display: none;
  }

  /* ═════════ the phone's menu: every section on one screen ═════════ */
  .rail-menu {
    width: 100vw;
    max-width: none;
    height: 100vh;
    height: 100dvh;
    max-height: none;
    margin: 0;
    padding: 0;
    border: 0;
    background: #0e1016;
    color: var(--cream);
    overflow: hidden;
  }
  .rail-menu::backdrop {
    background: rgba(0, 0, 0, 0.6);
  }
  .rail-menu[open] .menu-body {
    animation: menu-in 0.22s ease-out;
  }
  .menu-body {
    height: 100%;
    box-sizing: border-box;
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: max(1.2rem, env(safe-area-inset-top)) 1rem
      calc(5.5rem + env(safe-area-inset-bottom));
  }
  .menu-kicker {
    margin: 1.3rem 0.6rem 0.45rem;
    font-family: var(--font-ui);
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--gold);
  }
  .menu-kicker:first-child {
    margin-top: 0.3rem;
  }
  .menu-row {
    display: flex;
    align-items: center;
    gap: 0.8rem;
    width: 100%;
    padding: 0.55rem 0.6rem;
    border: 0;
    border-radius: 8px;
    background: none;
    color: var(--cream);
    font-family: 'Khand', var(--font-ui);
    font-size: 1.1rem;
    letter-spacing: 0.02em;
    line-height: 1.15;
    text-align: left;
    cursor: pointer;
  }
  .menu-row b {
    font-weight: 600;
  }
  .menu-row.active {
    background: rgba(255, 255, 255, 0.08);
  }
  .menu-row:focus-visible {
    outline: 2px solid var(--gold);
    outline-offset: -2px;
  }
  .menu-row .bar {
    flex: none;
    width: 0.32rem;
    height: 1.2rem;
    border-radius: 2px;
  }
  /* the Intro's own red-to-blue */
  .menu-row .bar.swatch {
    background: linear-gradient(180deg, #c03a3a, #2b5fd0);
  }
  .menu-row img {
    flex: none;
    width: 0.9rem;
    height: 1.12rem;
    margin: 0 -0.29rem;
    border-radius: 1px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.6);
  }
  .menu-row .aside {
    flex: none;
    margin-left: auto;
    padding-left: 0.6rem;
    font-family: var(--font-ui);
    font-size: 0.82rem;
    font-weight: 500;
    letter-spacing: 0.03em;
    color: #8e95a5;
  }
  .menu-close {
    position: fixed;
    right: 1rem;
    bottom: calc(1rem + env(safe-area-inset-bottom));
    padding: 0.7rem 1.25rem 0.65rem;
    border: 0;
    border-radius: 999px;
    background: var(--gold);
    color: #1a1408;
    font-family: var(--font-ui);
    font-size: 0.9rem;
    font-weight: 700;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    cursor: pointer;
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.55);
  }
  .menu-close:focus-visible {
    outline: 2px solid var(--cream);
    outline-offset: 2px;
  }
  @keyframes menu-in {
    from {
      opacity: 0;
      transform: translateY(12px);
    }
  }

  /* ═════════ phone: a strip along the bottom, scrolling sideways ═════════ */
  @media (max-width: 900px) {
    .era-rail {
      top: auto;
      right: 0;
      width: auto;
      height: var(--rail-h);
      flex-direction: row;
      align-items: stretch;
      box-shadow: 0 -6px 22px rgba(0, 0, 0, 0.45);
      padding-bottom: env(safe-area-inset-bottom);
    }
    .rail-list {
      flex-direction: row;
      justify-content: flex-start;
      overflow-x: auto;
      overflow-y: hidden;
    }
    .rail-box {
      flex: none;
      width: auto;
      padding: 0 0.95rem;
      border-top: none;
      border-left: 1px solid rgba(255, 255, 255, 0.2);
      font-size: 0.95rem;
      letter-spacing: 0.055em;
    }
    .rail-box:last-child,
    .rail-doc:last-child {
      border-bottom: none;
      border-right: 1px solid rgba(255, 255, 255, 0.2);
    }
    .rail-doc {
      flex: none;
      width: auto;
      padding: 0 0.85rem;
      border-top: none;
      border-left: 1px solid rgba(150, 185, 255, 0.18);
      box-shadow: inset 0 -3px 0 rgba(122, 168, 240, 0.5);
      font-size: 0.95rem;
      white-space: nowrap;
    }
    .rail-box.chapter {
      font-size: 1.02rem;
    }
    /* the double rules stand upright in the strip */
    .rail-box.chapter + .rail-box:not(.chapter),
    .rail-box:not(.chapter) + .rail-box.chapter {
      border-top: none;
      border-left: 2px solid var(--cream);
    }
    .rail-box {
      white-space: nowrap;
    }
    /* on a phone it floats in the corner, just above the strip */
    .to-top {
      position: fixed;
      right: 0.7rem;
      bottom: calc(var(--rail-h) + 0.7rem);
      width: auto;
      padding: 0.6rem 0.8rem 0.55rem;
      border: 1px solid rgba(243, 239, 228, 0.35);
      border-radius: 999px;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.5);
    }
    .to-top.idle {
      opacity: 0;
      pointer-events: none;
    }
    /* the year, with three lines beside it, opens the menu */
    .rail-head {
      position: relative;
      flex: none;
      display: flex;
      align-items: stretch;
      background: #050404;
    }
    .menu-glyph {
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 0.17rem;
      padding-right: 0.65rem;
    }
    .menu-glyph i {
      display: block;
      width: 0.8rem;
      height: 2px;
      border-radius: 1px;
      background: var(--gold);
    }
    .menu-btn {
      display: block;
      position: absolute;
      inset: 0;
      padding: 0;
      border: 0;
      background: none;
      cursor: pointer;
    }
    .menu-btn:focus-visible {
      outline: 2px solid var(--gold);
      outline-offset: -2px;
    }
  }
</style>
