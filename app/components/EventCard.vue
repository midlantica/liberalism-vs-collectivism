<script setup lang="ts">
  import type { TimelineEvent } from '~/data/events'
  import { freedomColor } from '~/utils/freedom'
  import { images } from '~/data/images'
  import { foundingTexts } from '~/data/founding'
  import { marks } from '~/data/marks'
  import { galleries } from '~/data/galleries'
  import { typo } from '~/utils/typo'

  const props = defineProps<{
    event: TimelineEvent
    side: 'left' | 'right'
    /** When set, the row belongs to a lane in a forked (dual-spine) era */
    lane?: 'world' | 'america' | null
    /** Dim this row because the reader is focusing the other lane */
    dimmed?: boolean
  }>()

  /** the title and blurb, with any {debt} filled in from Treasury's figure */
  const copy = useDebtCopy()
  const title = computed(() => copy(props.event.title))
  const blurb = computed(() => copy(props.event.blurb))
  /**
   * The event's picture. Before the fork there is open ground on the far side
   * of the road from every card, and the picture hangs there as a framed
   * plate. After the fork, and on a phone, it sits inside the card instead.
   */
  const picture = computed(() => {
    const known = images[props.event.id]
    const src = props.event.image ?? known?.src
    if (!src) return null
    return {
      src,
      w: known?.w,
      h: known?.h,
      whole: known?.whole,
      credit: known
        ? `${known.title} — ${known.artist} (${known.license})`
        : '',
    }
  })

  /**
   * A card that earns more than one picture (data/galleries.ts): its cover
   * prints lie overlapped where the plate would hang, and open a walk through
   * them all.
   */
  const gallery = computed(() => galleries[props.event.id])
  const { openTour } = useTour()
  function tour() {
    openTour(props.event.id, title.value)
  }

  // the founding text this card can open whole, if it is one of them
  const founding = computed(() =>
    props.event.founding
      ? foundingTexts.find((t) => t.id === props.event.founding)
      : undefined
  )
  const { openFounding } = useFounding()

  // the ratchet or torch, on the cards that carry one
  const mark = computed(() => marks[props.event.id])

  /**
   * When the picture is a portrait of one of the intro's faces, it opens that
   * person's own words: the frame becomes a button, tagged in their side's
   * colour.
   */
  const voice = computed(() => findVoice(props.event.person))
  const voiceLabel = computed(() => {
    const name = voice.value?.face.name
    return name ? `In ${name.split(' ').pop()}'s words` : ''
  })
  const { openVoice } = useVoice()
  function hear() {
    if (voice.value) openVoice(voice.value.face, voice.value.side)
  }

  /* a card with a `line` says that one sentence, and opens to the rest
     (quote, blurb, sources) with a tap. The rest is in the page all along,
     only hidden, so search engines and find-in-page still reach it. */
  const line = computed(() => props.event.line && copy(props.event.line))
  const open = ref(false)
  const short = computed(() => !!line.value && !open.value)
  /** a tap on a closed card opens it; only "Less" closes it again, so
      selecting its words never does */
  function onCard(e: MouseEvent) {
    if (!short.value || (e.target as HTMLElement).closest('a, button')) return
    open.value = true
  }

  const dotColor = computed(() => freedomColor(props.event.freedom))

  const categoryLabel: Record<string, string> = {
    tyranny: 'Concentrated Power',
    liberty: 'Liberty Milestone',
    collectivist: 'Collectivism',
    war: 'War & Catastrophe',
    idea: 'Idea',
    civilization: 'Civilization',
  }

  const hasSplat = computed(
    () => props.event.category === 'collectivist' && props.event.magnitude >= 2
  )

  // Reveal-on-scroll handled as component state so re-renders (e.g. lane-focus
  // toggling) can never wipe the visibility class.
  const rootEl = ref<HTMLElement | null>(null)
  const revealed = ref(false)
  onMounted(() => {
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          revealed.value = true
          io.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    if (rootEl.value) io.observe(rootEl.value)
  })
</script>

<template>
  <div
    :id="`card-${event.id}`"
    ref="rootEl"
    :data-year="event.year"
    class="event-row reveal"
    :class="[
      `side-${side}`,
      `cat-${event.category}`,
      lane ? `lane-${lane}` : '',
      {
        dimmed,
        visible: revealed,
        'has-plate': (picture || gallery) && !lane,
      },
    ]"
  >
    <!-- red blob splat for collectivist events -->
    <span
      v-if="hasSplat"
      class="splat"
      :class="`m${event.magnitude}`"
      aria-hidden="true"
    />
    <!-- spine dot -->
    <div class="dot-wrap">
      <span
        class="dot"
        :class="{ 'dot-blob': event.category === 'collectivist' }"
        :style="{
          background: dotColor,
          boxShadow: `0 0 14px 2px ${freedomColor(event.freedom, 0.55)}`,
        }"
      />
    </div>
    <!-- connector -->
    <div
      class="connector"
      :style="{
        background: dotColor,
        boxShadow: `0 0 6px ${freedomColor(event.freedom, 0.5)}`,
      }"
    />
    <!-- the pictures, across the road from the card -->
    <figure v-if="gallery && !lane" class="plate plate-stack">
      <GalleryStack :gallery="gallery" :title="title" @open="tour" />
    </figure>
    <!-- the picture, across the road from the card -->
    <figure v-else-if="picture && !lane" class="plate">
      <component
        :is="voice ? 'button' : 'div'"
        class="frame"
        :class="voice && `voice-${voice.side}`"
        :type="voice ? 'button' : undefined"
        :aria-label="voice ? `${voiceLabel}: ${voice.face.name}` : undefined"
        @click="hear"
      >
        <img
          :src="picture.src"
          :width="picture.w"
          :height="picture.h"
          :alt="voice ? '' : title"
          :title="picture.credit"
          loading="lazy"
        />
        <span v-if="voice" class="voice-tag" aria-hidden="true"
          ><svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M3 19v-5.5C3 9 5.7 6.2 10 5.5V8.4c-2.2.6-3.3 2-3.3 4.1H10V19zm11 0v-5.5c0-4.5 2.7-7.3 7-8V8.4c-2.2.6-3.3 2-3.3 4.1H21V19z"
            /></svg
          >{{ voiceLabel }}</span
        >
      </component>
    </figure>
    <!-- card -->
    <article class="card" :class="{ openable: !!line, short }" @click="onCard">
      <CardMark v-if="mark" :mark="mark" :corner="side" />
      <header class="card-head">
        <span class="icon" aria-hidden="true">{{ event.icon }}</span>
        <div class="head-text">
          <div class="meta">
            <span class="year">{{ event.yearLabel }}</span>
            <span class="cat">{{ categoryLabel[event.category] }}</span>
            <span
              v-if="event.track === 'america' && !lane"
              class="track-flag"
              title="American track"
              >🇺🇸</span
            >
          </div>
          <h3 class="title">{{ typo(title) }}</h3>
        </div>
      </header>
      <component
        :is="voice ? 'button' : 'div'"
        v-if="picture"
        class="card-pic"
        :class="[voice && `voice-${voice.side}`, { whole: picture.whole }]"
        :style="picture.whole ? { '--pic': `url(${picture.src})` } : undefined"
        :type="voice ? 'button' : undefined"
        :aria-label="voice ? `${voiceLabel}: ${voice.face.name}` : undefined"
        @click="hear"
      >
        <img
          class="card-img"
          :src="picture.src"
          :width="picture.w"
          :height="picture.h"
          :alt="voice ? '' : title"
          :title="picture.credit"
          loading="lazy"
        />
        <span v-if="voice" class="voice-tag" aria-hidden="true"
          ><svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M3 19v-5.5C3 9 5.7 6.2 10 5.5V8.4c-2.2.6-3.3 2-3.3 4.1H10V19zm11 0v-5.5c0-4.5 2.7-7.3 7-8V8.4c-2.2.6-3.3 2-3.3 4.1H21V19z"
            /></svg
          >{{ voiceLabel }}</span
        >
      </component>
      <div v-if="gallery" class="card-pic card-stack">
        <GalleryStack :gallery="gallery" :title="title" @open="tour" />
      </div>
      <p v-if="line" v-show="short" class="line">{{ line }}</p>
      <!-- closed, the rest is hidden "until found": find-in-page still
           searches it, and a match opens the card -->
      <div
        :id="`full-${event.id}`"
        :hidden="short ? 'until-found' : undefined"
        @beforematch="open = true"
      >
        <blockquote v-if="event.quote" class="pull">
          <p>"{{ event.quote.text }}"</p>
          <cite>{{ event.quote.who }}</cite>
        </blockquote>
        <p class="blurb">{{ typo(blurb) }}</p>
      </div>
      <!-- a founding text opens from a closed card too: it is a door, not
           more to read. The notes live on the Sources page; a new tab keeps
           the reader's place on this long road. -->
      <p v-if="line || event.source || founding || gallery" class="card-links">
        <button
          v-if="gallery"
          type="button"
          class="sources-link read-link tour-link"
          @click="tour"
        >
          {{ gallery.slides.length }} pictures
        </button>
        <a
          v-if="founding"
          class="sources-link read-link"
          :href="`/${founding.id}`"
          @click.prevent="openFounding(founding.id)"
          >Read {{ founding.short }}</a
        >
        <a
          v-if="event.source"
          v-show="!short"
          class="sources-link"
          :href="`/sources#card-${event.id}`"
          target="_blank"
          rel="noopener"
          >Sources</a
        >
        <button
          v-if="line"
          type="button"
          class="more"
          :aria-expanded="open"
          :aria-controls="`full-${event.id}`"
          @click="open = !open"
        >
          {{ open ? 'Less' : 'More' }}
        </button>
      </p>
    </article>
  </div>
</template>

<style scoped>
  .event-row {
    position: relative;
    display: flex;
    align-items: flex-start;
    padding: clamp(1.4rem, 3vh, 2.6rem) 0;
    transition:
      opacity 0.45s ease,
      filter 0.45s ease;
  }

  /* lane focus dimming */
  .event-row.dimmed {
    opacity: 0.14;
    filter: grayscale(0.9);
  }

  /* dual-lane positioning (desktop only; mobile falls back to section default) */
  @media (min-width: 761px) {
    /* the two roads run side by side down the middle (--lane-gap apart, set
     on the section); each one's cards hang off its outer side */
    .lane-world {
      --spine-x: calc(50% - var(--lane-gap) / 2);
      --card-cap: calc(
        50% - var(--lane-gap) / 2 - var(--connector-w, 3.2rem) - 0.75rem
      );
    }
    .lane-america {
      --spine-x: calc(50% + var(--lane-gap) / 2);
      --card-cap: calc(
        50% - var(--lane-gap) / 2 - var(--connector-w, 3.2rem) - 0.75rem
      );
    }
  }

  /* spine dot centred on the spine */
  .dot-wrap {
    position: absolute;
    left: var(--spine-x);
    top: calc(clamp(1.4rem, 3vh, 2.6rem) + 1.1rem);
    transform: translateX(-50%);
    z-index: 2;
  }
  .dot {
    display: block;
    width: 15px;
    height: 15px;
    border-radius: 50%;
    border: 2px solid rgba(255, 255, 255, 0.55);
  }
  .dot-blob {
    border-radius: 58% 42% 55% 45% / 45% 58% 42% 55%;
    transform: scale(1.35);
    border-color: rgba(255, 120, 120, 0.6);
  }

  /* red blob splat behind collectivist events */
  .splat {
    position: absolute;
    left: var(--spine-x);
    top: calc(clamp(1.4rem, 3vh, 2.6rem) + 1.5rem);
    width: 150px;
    height: 120px;
    transform: translate(-50%, -50%) rotate(-8deg);
    background: radial-gradient(
      closest-side,
      rgba(190, 30, 30, 0.42),
      rgba(150, 20, 20, 0.2) 48%,
      transparent 76%
    );
    border-radius: 63% 37% 54% 46% / 55% 48% 52% 45%;
    filter: blur(7px);
    pointer-events: none;
    z-index: 0;
  }
  .splat.m3 {
    width: 250px;
    height: 210px;
    transform: translate(-50%, -50%) rotate(11deg);
    border-radius: 42% 58% 47% 53% / 58% 41% 59% 42%;
  }

  /* connector from spine to card */
  /* full colour and 3px, so it holds up on the dark grounds; centred on the
     dot (its top + half its 15px) */
  .connector {
    position: absolute;
    top: calc(clamp(1.4rem, 3vh, 2.6rem) + 1.1rem + 7.5px);
    translate: 0 -50%;
    height: 3px;
    border-radius: 2px;
    width: var(--connector-w, 3.2rem);
    z-index: 1;
  }
  .side-right .connector {
    left: var(--spine-x);
  }
  .side-left .connector {
    right: calc(100% - var(--spine-x));
  }

  .card {
    width: min(
      var(--card-w, 27rem),
      var(--card-cap, calc(50% - var(--connector-w, 3.2rem) - 1rem))
    );
    background: var(--era-surface, rgba(0, 0, 0, 0.34));
    border: 1px solid color-mix(in srgb, var(--era-accent) 22%, transparent);
    border-radius: 10px;
    padding: 1rem 1.15rem 1.05rem;
    backdrop-filter: blur(2px);
    position: relative;
    z-index: 1;
  }
  .side-right .card {
    margin-left: calc(var(--spine-x) + var(--connector-w, 3.2rem));
  }
  .side-left .card {
    margin-left: auto;
    margin-right: calc(100% - var(--spine-x) + var(--connector-w, 3.2rem));
  }

  .cat-collectivist .card {
    border-color: rgba(190, 60, 60, 0.45);
    background:
      radial-gradient(
        ellipse 130% 90% at 15% 0%,
        rgba(150, 30, 30, 0.28),
        transparent 60%
      ),
      var(--era-surface, rgba(0, 0, 0, 0.36));
  }
  .cat-liberty .card {
    border-color: rgba(80, 130, 220, 0.45);
    background:
      radial-gradient(
        ellipse 130% 90% at 15% 0%,
        rgba(40, 85, 180, 0.22),
        transparent 60%
      ),
      var(--era-surface, rgba(0, 0, 0, 0.36));
  }

  .card-head {
    display: flex;
    align-items: center;
    gap: 1rem;
  }
  /* as tall as the year and title together, in a box of its own */
  .icon {
    flex: none;
    width: 2.65rem;
    font-size: 2.5rem;
    line-height: 1;
    text-align: center;
    /* glyphs with no colour emoji (cuneiform 𒀭) are drawn in the text colour:
       give them the era's ink, not the page's pale default */
    color: var(--era-text);
  }
  .meta {
    display: flex;
    align-items: baseline;
    gap: 0.6rem;
    flex-wrap: wrap;
  }
  .year {
    font-family: var(--font-ui);
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: var(--era-accent);
  }
  .cat {
    font-family: var(--font-ui);
    font-size: 0.66rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--era-muted);
  }
  .track-flag {
    font-size: 0.75rem;
  }
  .title {
    margin: 0.15rem 0 0;
    font-family: var(--font-headline);
    font-size: 1rem;
    font-weight: 650;
    line-height: 1.25;
    color: var(--era-text);
  }
  .card-pic {
    position: relative;
    display: block;
    width: 100%;
    margin-top: 0.7rem;
    padding: 0;
    border: 0;
    background: none;
    font: inherit;
    color: inherit;
  }
  .card-img {
    display: block;
    width: 100%;
    height: auto;
    max-height: 15rem;
    object-fit: cover;
    object-position: center 25%;
    border-radius: 4px;
    border: 1px solid color-mix(in srgb, var(--era-accent) 30%, transparent);
    /* a common tone, so pictures from forty centuries sit together */
    filter: sepia(0.08);
  }

  /* a statue, a stele, a title page: the whole of it, standing in a box
     filled by a soft copy of itself */
  .card-pic.whole {
    overflow: hidden;
    border: 1px solid color-mix(in srgb, var(--era-accent) 30%, transparent);
    border-radius: 4px;
  }
  .card-pic.whole::before {
    content: '';
    position: absolute;
    inset: -1.2rem;
    background: var(--pic) center / cover;
    filter: blur(16px) saturate(0.8) brightness(0.9);
  }
  .card-pic.whole .card-img {
    position: relative;
    height: min(21rem, 56vh);
    max-height: none;
    object-fit: contain;
    border: 0;
    border-radius: 0;
  }

  /* ── the plate: a framed picture on the open side of the road ── */
  .plate {
    position: absolute;
    top: clamp(1.4rem, 3vh, 2.6rem);
    margin: 0;
    width: min(23rem, calc(50% - var(--connector-w, 3.2rem) - 1.5rem));
    display: flex;
    z-index: 1;
  }
  .side-right .plate {
    right: calc(100% - var(--spine-x) + var(--connector-w, 3.2rem));
    justify-content: flex-end;
  }
  .side-left .plate {
    left: calc(var(--spine-x) + var(--connector-w, 3.2rem));
    justify-content: flex-start;
  }
  .frame {
    position: relative;
    display: block;
    max-width: 100%;
    padding: 0;
    border: 0;
    background: none;
    font: inherit;
    color: inherit;
    transition: transform 0.25s ease;
  }
  .plate img {
    display: block;
    width: auto;
    height: auto;
    max-width: 100%;
    max-height: 19rem;
    padding: 0.4rem;
    background: var(--era-surface, rgba(0, 0, 0, 0.4));
    border: 1px solid color-mix(in srgb, var(--era-accent) 45%, transparent);
    border-radius: 3px;
    box-shadow: 0 10px 26px rgba(0, 0, 0, 0.38);
    filter: sepia(0.08);
    transition: box-shadow 0.25s ease;
  }
  /* hung by hand: never quite square */
  .side-right .frame {
    transform: rotate(-1.2deg);
  }
  .side-left .frame {
    transform: rotate(1deg);
  }

  /* ── a portrait that speaks: tagged, and lifted under the pointer ── */
  .voice-state {
    --voice: #b23a3a;
  }
  .voice-liberty {
    --voice: #3f78d4;
  }
  button.frame,
  button.card-pic {
    cursor: pointer;
  }
  .voice-tag {
    position: absolute;
    left: 0.75rem;
    bottom: -0.75rem;
    display: flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.22rem 0.75rem 0.2rem 0.24rem;
    border: 1.5px solid var(--voice);
    border-radius: 999px;
    background: rgba(14, 12, 11, 0.94);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.45);
    font-family: var(--font-ui);
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    line-height: 1.3;
    text-transform: uppercase;
    white-space: nowrap;
    color: var(--cream);
    transition:
      background 0.2s ease,
      transform 0.2s ease;
  }
  .voice-tag svg {
    flex: none;
    width: 1.45rem;
    height: 1.45rem;
    padding: 0.28rem;
    border-radius: 50%;
    background: var(--voice);
    fill: #fff;
  }
  button.frame:hover,
  button.frame:focus-visible {
    transform: rotate(0deg) translateY(-4px);
    outline: none;
  }
  button.frame:hover img,
  button.frame:focus-visible img {
    box-shadow:
      0 16px 34px rgba(0, 0, 0, 0.45),
      0 0 0 2px var(--voice);
  }
  button.frame:hover .voice-tag,
  button.frame:focus-visible .voice-tag,
  button.card-pic:hover .voice-tag,
  button.card-pic:focus-visible .voice-tag {
    background: var(--voice);
    transform: scale(1.05);
  }
  button.card-pic:focus-visible {
    outline: 2px solid var(--voice);
    outline-offset: 2px;
  }
  /* inside the card, the tag sits on the picture's own corner */
  .card-pic .voice-tag {
    bottom: 0.55rem;
    left: 0.55rem;
  }
  /* a row with a plate is at least as tall as the plate */
  .has-plate {
    min-height: 23rem;
  }
  /* where the plate hangs, the card does not repeat the picture */
  @media (min-width: 761px) {
    .has-plate .card-pic {
      display: none;
    }
  }
  .blurb {
    margin: 0.65rem 0 0;
    font-size: 0.8rem;
    line-height: 1.55;
    color: var(--era-text);
    letter-spacing: -0.01em;
    /* no last line left with a single word on it */
    text-wrap: pretty;
  }

  /* the one line, and the way to the rest */
  .openable {
    cursor: pointer;
  }
  .line {
    margin: 0.6rem 0 0;
    font-size: 0.95rem;
    line-height: 1.5;
    color: var(--era-text);
    text-wrap: pretty;
  }
  .more {
    display: inline-block;
    margin: 0;
    padding: 0;
    border: 0;
    background: none;
    font-family: var(--font-ui);
    font-size: 0.74rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--era-accent);
    cursor: pointer;
  }
  .more::after {
    content: ' +';
  }
  .more[aria-expanded='true']::after {
    content: ' \2212';
  }

  /* the words that make a card a headline (straight quotes: the face draws
     curly ones like accents) */
  .pull {
    margin: 0.9rem 0 0.2rem;
    padding-left: 0.85rem;
    border-left: 3px solid var(--era-accent);
  }
  .pull p {
    margin: 0;
    font-family: var(--font-headline);
    font-size: 1.4rem;
    font-weight: 600;
    line-height: 1.2;
    color: var(--era-text);
    text-wrap: balance;
  }
  .pull cite {
    display: block;
    margin-top: 0.35rem;
    font-family: var(--font-ui);
    font-size: 0.7rem;
    font-style: normal;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--era-muted);
  }

  .card-links {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0 1.2rem;
    margin: 0.5rem 0 0;
  }
  .sources-link {
    display: inline-block;
    font-family: var(--font-ui);
    font-size: 0.74rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--era-muted);
    text-decoration: underline;
    text-decoration-color: color-mix(in srgb, currentColor 40%, transparent);
    text-underline-offset: 3px;
  }
  .sources-link:hover,
  .sources-link:focus-visible {
    color: var(--era-accent);
  }
  /* the founding text itself leads, in the era's own colour */
  .read-link {
    color: var(--era-accent);
  }
  button.tour-link {
    padding: 0;
    border: 0;
    background: none;
    cursor: pointer;
  }
  /* a gallery's prints in the card, on a phone */
  .card-stack {
    max-width: 21rem;
    margin: 0.8rem auto 0.3rem;
  }
  /* the stack is squarer than a picture: let it sit a little higher */
  .plate-stack {
    top: clamp(0.6rem, 1.5vh, 1.4rem);
  }

  /* reveal animation */
  .reveal {
    opacity: 0;
    transform: translateY(26px);
    transition:
      opacity 0.7s ease,
      transform 0.7s ease;
  }
  .reveal.visible {
    opacity: 1;
    transform: none;
  }
  .reveal.visible.dimmed {
    opacity: 0.14;
  }

  /* ── mobile: spine hugs the left, all cards to the right ── */
  @media (max-width: 760px) {
    .card,
    .side-left .card,
    .side-right .card {
      width: auto;
      margin-left: calc(var(--spine-x) + 1.6rem);
      margin-right: 0.25rem;
    }
    .side-left .connector,
    .side-right .connector {
      left: var(--spine-x);
      right: auto;
      width: 1.6rem;
    }
    .splat {
      display: none;
    }
    .plate {
      display: none;
    }
    .has-plate {
      min-height: 0;
    }
  }
</style>
