<script setup lang="ts">
  import { foundingTexts, type FoundingText } from '~/data/founding'
  import { images } from '~/data/images'

  /**
   * THE FOUNDING TEXTS — the last section's three plates: a photograph of
   * each parchment. Choosing one opens the whole text on a sheet of its own,
   * in the original spelling, with its signers. Close with the X, Escape, or a
   * click off the sheet. The texts live in data/founding.ts; the timeline's
   * cards open them too, through useFounding().
   */

  const sheet = ref<HTMLDialogElement | null>(null)
  const shown = ref<FoundingText | null>(null)
  const body = ref<HTMLElement | null>(null)
  const titleId = useId()

  const { $track } = useNuxtApp()
  function open(t: FoundingText) {
    shown.value = t
    sheet.value?.showModal()
    // every text opens at its first line
    nextTick(() => body.value?.scrollTo(0, 0))
    $track?.('act', `read-${t.id}`)
  }
  function close() {
    sheet.value?.close()
  }
  /** the dialog itself is only ever the target when the click lands off the sheet */
  function closeFromBackdrop(event: MouseEvent) {
    if (event.target === sheet.value) close()
  }

  const pic = (t: FoundingText) => images[t.image]!

  // the timeline's cards open the same sheet
  const { request } = useFounding()
  watch(request, (r) => {
    const t = r && foundingTexts.find((f) => f.id === r.id)
    if (t) open(t)
  })
</script>

<template>
  <div class="founding">
    <p class="founding-head">Start with our own. Read them whole.</p>
    <ul class="plates">
      <li v-for="t in foundingTexts" :key="t.id">
        <button type="button" class="doc-plate" @click="open(t)">
          <span class="parchment">
            <img
              :src="pic(t).src"
              :width="pic(t).w"
              :height="pic(t).h"
              alt=""
              loading="lazy"
            />
          </span>
          <b>{{ t.name }}</b>
          <span class="year">{{ t.year }}</span>
        </button>
      </li>
    </ul>
    <p class="founding-note">The full texts, in the original spelling.</p>

    <dialog
      ref="sheet"
      class="sheet"
      :aria-labelledby="titleId"
      @click="closeFromBackdrop"
    >
      <article v-if="shown" class="sheet-card">
        <button
          type="button"
          class="sheet-close"
          aria-label="Close"
          @click="close"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6 18 18M18 6 6 18" />
          </svg>
        </button>
        <header class="sheet-top">
          <img
            class="sheet-pic"
            :src="pic(shown).src"
            :width="pic(shown).w"
            :height="pic(shown).h"
            alt=""
          />
          <div>
            <h3 :id="titleId">{{ shown.name }}</h3>
            <p class="sheet-date">{{ shown.date }}</p>
          </div>
        </header>

        <div ref="body" class="sheet-body">
          <template v-for="(b, i) in shown.blocks" :key="i">
            <h4 v-if="'h' in b" :class="{ sub: b.h.startsWith('Section') }">
              {{ b.h }}
            </h4>
            <p v-else-if="'p' in b" :class="{ lead: b.lead }">{{ b.p }}</p>
            <h4 v-else-if="'part' in b" class="part">{{ b.part }}</h4>
            <p v-else-if="'note' in b" class="note">{{ b.note }}</p>
            <div v-else class="signers">
              <p v-if="b.lead" class="signer-lead">
                <span v-for="n in b.lead" :key="n">{{ n }}</span>
              </p>
              <dl>
                <div v-for="s in b.signers" :key="s.state">
                  <dt>{{ s.state }}</dt>
                  <dd>{{ s.names.join(', ') }}</dd>
                </div>
              </dl>
            </div>
          </template>

          <p class="sheet-note">
            {{ shown.note }}
            <a :href="shown.archives" target="_blank" rel="noopener"
              >The same text at the National Archives</a
            >
          </p>
        </div>
      </article>
    </dialog>
  </div>
</template>

<style scoped>
  /* ═════════ the three plates ═════════ */
  .founding {
    margin: 0 0 2.4rem;
    text-align: center;
  }
  .founding-head {
    margin: 0 0 0.9rem;
    font-family: var(--font-ui);
    font-size: clamp(0.78rem, 1.15vw, 0.9rem);
    font-weight: 600;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--gold);
  }
  .plates {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.9rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .doc-plate {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.3rem;
    width: 100%;
    height: 100%;
    padding: 0.7rem 0.6rem 0.8rem;
    border: 1px solid rgba(212, 161, 58, 0.4);
    border-radius: 8px;
    background: rgba(212, 161, 58, 0.07);
    color: inherit;
    font: inherit;
    cursor: pointer;
    transition:
      background 0.2s ease,
      border-color 0.2s ease;
  }
  .doc-plate:hover,
  .doc-plate:focus-visible {
    border-color: var(--gold);
    background: rgba(212, 161, 58, 0.15);
    outline: none;
  }
  /* the parchment, cropped to its head, tipping up a little on hover */
  .parchment {
    display: block;
    width: 100%;
    aspect-ratio: 4 / 3;
    margin-bottom: 0.35rem;
    overflow: hidden;
    border-radius: 3px;
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.45);
  }
  .parchment img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top;
    transition: transform 0.4s ease;
  }
  .doc-plate:hover .parchment img,
  .doc-plate:focus-visible .parchment img {
    transform: scale(1.05);
  }
  .doc-plate b {
    font-family: var(--font-headline);
    font-size: 1.05rem;
    font-weight: 600;
    line-height: 1.15;
    color: var(--cream);
    text-wrap: balance;
  }
  .doc-plate .year {
    font-family: var(--font-ui);
    font-size: 0.8rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    color: var(--gold);
  }
  .founding-note {
    margin: 0.7rem 0 0;
    font-family: var(--font-ui);
    font-size: 0.8rem;
    letter-spacing: 0.04em;
    color: #9e9c95;
  }

  /* ═════════ the sheet ═════════ */
  .sheet {
    width: min(94vw, 44rem);
    max-height: 92vh;
    margin: auto;
    padding: 0;
    overflow: visible;
    border: 0;
    background: transparent;
    color: #1c160b;
  }
  .sheet::backdrop {
    background: radial-gradient(
      circle at 50% 50%,
      rgba(40, 30, 12, 0.6),
      rgba(4, 3, 3, 0.88) 70%
    );
    backdrop-filter: blur(4px);
  }
  .sheet[open] .sheet-card {
    animation: sheet-in 0.25s ease-out;
  }
  .sheet-card {
    position: relative;
    display: flex;
    flex-direction: column;
    max-height: 92vh;
    border: 1px solid rgba(120, 90, 40, 0.5);
    border-radius: 10px;
    background: linear-gradient(172deg, #f9f3e2 0%, #efe4c8 100%);
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
    overflow: hidden;
  }
  .sheet-top {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 1.1rem 3.2rem 0.9rem 1.3rem;
    border-bottom: 1px solid rgba(120, 90, 40, 0.3);
    text-align: left;
  }
  .sheet-pic {
    flex: none;
    width: 3.6rem;
    height: auto;
    border-radius: 2px;
    box-shadow: 0 3px 8px rgba(60, 40, 10, 0.35);
  }
  .sheet-top h3 {
    margin: 0;
    font-family: 'IM Fell English', 'Palatino', Georgia, serif;
    font-size: clamp(1.35rem, 3.4vw, 1.8rem);
    font-weight: 400;
    line-height: 1.1;
    color: #1f3a6b;
  }
  .sheet-date {
    margin: 0.25rem 0 0;
    font-family: var(--font-ui);
    font-size: 0.8rem;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #6b5a35;
  }
  .sheet-body {
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: 1.1rem clamp(1.2rem, 4vw, 2.2rem) 1.6rem;
    text-align: left;
  }
  .sheet-body h4 {
    margin: 1.4em 0 0.4em;
    font-family: 'IM Fell English', 'Palatino', Georgia, serif;
    font-size: 1.2rem;
    font-weight: 400;
    line-height: 1.2;
    color: #1f3a6b;
  }
  .sheet-body h4:first-child {
    margin-top: 0.2em;
  }
  /* a section sits under its article or amendment */
  .sheet-body h4.sub {
    margin-top: 0.9em;
    font-size: 1.02rem;
    color: #3b4f73;
  }
  /* the Amendments: a part of their own, after the signers */
  .sheet-body h4.part {
    margin-top: 2em;
    padding-top: 1em;
    border-top: 1px solid rgba(120, 90, 40, 0.3);
    font-size: 1.5rem;
  }
  .sheet-body p.note {
    margin-bottom: 0.5em;
    font-family: var(--font-ui);
    font-size: 0.82rem;
    font-weight: 600;
    letter-spacing: 0.02em;
    line-height: 1.4;
    color: #6b5a35;
  }
  .sheet-body p {
    margin: 0 0 0.85em;
    font-family: var(--font-body);
    font-size: 1rem;
    line-height: 1.65;
    color: #2a2112;
    white-space: pre-line;
  }
  .sheet-body p.lead {
    font-size: 1.12rem;
  }
  .signers {
    margin: 1.6em 0 0.4em;
    padding-top: 1em;
    border-top: 1px solid rgba(120, 90, 40, 0.3);
  }
  .signer-lead {
    display: flex;
    flex-direction: column;
    margin-bottom: 0.9em !important;
  }
  .signer-lead span:first-child {
    font-family: 'IM Fell English', 'Palatino', Georgia, serif;
    font-size: 1.15rem;
    color: #1f3a6b;
  }
  .signers dl {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(13rem, 1fr));
    gap: 0.7rem 1.4rem;
    margin: 0;
  }
  .signers dt {
    font-family: var(--font-ui);
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #6b5a35;
  }
  .signers dd {
    margin: 0.1rem 0 0;
    font-family: var(--font-body);
    font-size: 0.95rem;
    line-height: 1.45;
    color: #2a2112;
  }
  .sheet-note {
    margin-top: 1.6em !important;
    padding-top: 0.9em;
    border-top: 1px solid rgba(120, 90, 40, 0.3);
    font-size: 0.85rem !important;
    color: #6b5a35 !important;
  }
  .sheet-note a {
    display: block;
    margin-top: 0.3em;
    color: #1f3a6b;
  }
  .sheet-close {
    position: absolute;
    top: 0.5rem;
    right: 0.5rem;
    z-index: 1;
    width: 2.6rem;
    height: 2.6rem;
    display: grid;
    place-items: center;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: transparent;
    color: rgba(31, 58, 107, 0.6);
    cursor: pointer;
    transition: color 0.2s ease;
  }
  .sheet-close svg {
    width: 1.2rem;
    height: 1.2rem;
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
  }
  .sheet-close:hover,
  .sheet-close:focus-visible {
    color: #1f3a6b;
    outline: none;
  }

  @keyframes sheet-in {
    from {
      opacity: 0;
      transform: translateY(8px) scale(0.98);
    }
  }

  @media (max-width: 560px) {
    .plates {
      grid-template-columns: 1fr;
    }
    .parchment {
      aspect-ratio: 16 / 7;
    }
  }
</style>
