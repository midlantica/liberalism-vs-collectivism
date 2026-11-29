<script setup lang="ts">
  import type { CommonMan } from '~/data/eras'

  /**
   * THE COMMON MAN — who the ordinary person was in this age, and who ruled
   * his life: freedom is the thing taken, and the rest follows. One plate before the fork; two side by side after it: the
   * same man, two roads.
   */
  import { images } from '~/data/images'
  import { typo } from '~/utils/typo'

  const props = defineProps<{ men: CommonMan[]; eraId: string }>()

  /** a period picture of him, where one is on file (see data/images.ts) */
  function pictureOf(m: CommonMan) {
    if (m.image) return { src: m.image, credit: '' }
    const known =
      images[m.lane ? `man-${props.eraId}-${m.lane}` : `man-${props.eraId}`]
    return known
      ? {
          src: known.src,
          credit: `${known.title} — ${known.artist} (${known.license})`,
        }
      : null
  }

  const laneLabel = { world: '🌍 The World', america: '🇺🇸 America' }
</script>

<template>
  <div class="common-man" :class="{ forked: men.length > 1 }">
    <p class="cm-kicker">The common man</p>
    <div class="cm-plates">
      <div v-for="m in men" :key="m.status" class="cm-plate">
        <img
          v-if="pictureOf(m)"
          class="cm-img"
          :src="pictureOf(m)!.src"
          :title="pictureOf(m)!.credit"
          alt=""
          loading="lazy"
        />
        <div class="cm-copy">
          <p v-if="m.lane" class="cm-lane">{{ laneLabel[m.lane] }}</p>
          <p class="cm-status">{{ m.status }}</p>
          <p class="cm-who">{{ typo(m.who) }}</p>
          <p class="cm-ruler">
            <span>Who rules his life</span>
            {{ m.ruler }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
  .common-man {
    margin: 2rem auto 0;
    max-width: 52rem;
    text-align: left;
  }
  .common-man.forked {
    max-width: 58rem;
  }
  .cm-kicker {
    margin: 0 0 0.7rem;
    text-align: center;
    font-family: var(--font-ui);
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.32em;
    text-transform: uppercase;
    color: var(--era-muted);
  }
  .cm-plates {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
    gap: 0.9rem;
  }
  .cm-plate {
    overflow: hidden;
    /* the plate sits on the gate's photograph: where an era's surface is
       glass (Now), back it with the era's solid ground so the words read */
    background:
      var(--era-surface, rgba(0, 0, 0, 0.36)),
      color-mix(in srgb, var(--era-chip, #000) 88%, transparent);
    border: 1px solid color-mix(in srgb, var(--era-accent) 30%, transparent);
    border-left: 3px solid var(--era-accent);
    border-radius: 6px;
  }
  .cm-img {
    display: block;
    width: 100%;
    height: clamp(7.5rem, 17vh, 10rem);
    object-fit: cover;
    object-position: center 12%;
    filter: sepia(0.08);
    border-radius: 4px 4px 0 0;
  }
  .cm-copy {
    padding: 0.9rem 1.15rem 1rem;
  }
  .cm-lane {
    margin: 0 0 0.3rem;
    font-family: var(--font-ui);
    font-size: 0.68rem;
    font-weight: 700;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--era-muted);
  }
  .cm-status {
    margin: 0;
    font-family: var(--font-headline);
    font-size: 1.5rem;
    font-weight: 700;
    line-height: 1.1;
    color: var(--era-accent);
  }
  .cm-who {
    margin: 0.55rem 0 0;
    font-size: 0.95rem;
    line-height: 1.6;
    color: var(--era-text);
  }
  .cm-ruler {
    margin: 0.85rem 0 0;
    padding-top: 0.65rem;
    border-top: 1px solid color-mix(in srgb, var(--era-accent) 20%, transparent);
    font-family: var(--font-display);
    font-size: 1rem;
    font-weight: 650;
    color: var(--era-text);
  }
  .cm-ruler span {
    display: block;
    margin-bottom: 0.15rem;
    font-family: var(--font-ui);
    font-size: 0.64rem;
    font-weight: 600;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--era-muted);
  }

  @media (min-width: 901px) {
    .common-man:not(.forked) .cm-plate {
      display: grid;
      grid-template-columns: minmax(0, 1.15fr) minmax(12rem, 0.85fr);
      min-height: clamp(14rem, 31vh, 17rem);
    }
    .common-man:not(.forked) .cm-img {
      grid-column: 2;
      grid-row: 1;
      width: 100%;
      height: 100%;
      min-height: 0;
      border-radius: 0 4px 4px 0;
    }
    .common-man:not(.forked) .cm-copy {
      grid-column: 1;
      grid-row: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      padding: clamp(1rem, 2vw, 1.5rem);
    }
  }
</style>
