<script setup lang="ts">
  import { images } from '~/data/images'

  /**
   * THE AXIS — total state at one end, liberty at the other. Labels sit above
   * the bar; with `medley`, the people who stood at each end hang from it in
   * strings, and whatever is passed as the default slot sits between them.
   * Shown on the introduction and again at the very end.
   * Faces are the `p-…` portraits in data/images.ts; reorder or cut freely.
   */
  defineProps<{ medley?: boolean; note?: string }>()

  const tyrants: Array<[string, string]> = [
    ['p-louis', 'Louis XIV'],
    ['p-robespierre', 'Robespierre'],
    ['p-napoleon', 'Napoleon'],
    ['p-marx', 'Karl Marx'],
    ['p-lenin', 'Lenin'],
    ['p-mussolini', 'Mussolini'],
    ['p-stalin', 'Stalin'],
    ['p-hitler', 'Hitler'],
    ['p-mao', 'Mao'],
    ['p-polpot', 'Pol Pot'],
  ]
  const heroes: Array<[string, string]> = [
    ['p-locke', 'John Locke'],
    ['p-montesquieu', 'Montesquieu'],
    ['p-smith', 'Adam Smith'],
    ['p-burke', 'Edmund Burke'],
    ['p-washington', 'George Washington'],
    ['p-jefferson', 'Thomas Jefferson'],
    ['p-madison', 'James Madison'],
    ['p-wilberforce', 'William Wilberforce'],
    ['p-tocqueville', 'Alexis de Tocqueville'],
    ['p-lincoln', 'Abraham Lincoln'],
    ['p-douglass', 'Frederick Douglass'],
    ['p-churchill', 'Winston Churchill'],
    ['p-hayek', 'F. A. Hayek'],
    ['p-thatcher', 'Margaret Thatcher'],
    ['p-reagan', 'Ronald Reagan'],
  ]

  /** deal the faces into strings: each string hangs from the bar */
  function strings(list: Array<[string, string]>, count: number) {
    const faces = list
      .filter(([key]) => images[key])
      .map(([key, name]) => ({ key, name, src: images[key]!.src }))
    const out: (typeof faces)[] = Array.from({ length: count }, () => [])
    faces.forEach((f, i) => out[i % count]!.push(f))
    return out
  }
  const tyrantStrings = strings(tyrants, 3)
  const heroStrings = strings(heroes, 4)
  /** how far each string drops before its first face — never a tidy row */
  const drops = [0.55, 1.5, 0.2, 1.1]
</script>

<template>
  <div class="axis" :class="{ medley }">
    <p v-if="note" class="axis-note">{{ note }}</p>

    <div class="axis-labels">
      <p class="end end-state">
        <b>Total State</b>
        <span>tyranny · collectivism</span>
      </p>
      <p class="end end-liberty">
        <b>Liberty</b>
        <span>small government · big individual</span>
      </p>
    </div>

    <div class="axis-bar" aria-hidden="true" />

    <div v-if="medley" class="axis-hang">
      <div class="hang hang-state">
        <div
          v-for="(str, i) in tyrantStrings"
          :key="i"
          class="string"
          :style="{ '--drop': `${drops[i]}rem` }"
        >
          <img
            v-for="f in str"
            :key="f.key"
            :src="f.src"
            :alt="f.name"
            :title="f.name"
          />
        </div>
      </div>

      <div class="axis-between"><slot /></div>

      <div class="hang hang-liberty">
        <div
          v-for="(str, i) in heroStrings"
          :key="i"
          class="string"
          :style="{ '--drop': `${drops[i]}rem` }"
        >
          <img
            v-for="f in str"
            :key="f.key"
            :src="f.src"
            :alt="f.name"
            :title="f.name"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
  .axis {
    width: 100%;
    --face: clamp(2.3rem, 6.4vh, 3.4rem);
  }
  .axis-note {
    margin: 0 0 0.7em;
    text-align: center;
    font-style: italic;
    font-size: clamp(0.95rem, 2.3vh, 1.15rem);
    color: #bfb7a5;
  }
  .axis-labels {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 1rem;
  }
  .end {
    margin: 0;
    font-family: var(--font-ui);
    text-transform: uppercase;
    line-height: 1.15;
  }
  .end b {
    display: block;
    font-size: clamp(1.25rem, 3.6vh, 1.9rem);
    font-weight: 700;
    letter-spacing: 0.12em;
  }
  .end span {
    font-size: clamp(0.72rem, 1.9vh, 0.95rem);
    font-weight: 500;
    letter-spacing: 0.1em;
    color: #bfb7a5;
  }
  .end-state b {
    color: #d97070;
  }
  .end-liberty {
    text-align: right;
  }
  .end-liberty b {
    color: #7aa8f0;
  }
  .axis-bar {
    position: relative;
    z-index: 1;
    height: clamp(12px, 2.2vh, 18px);
    margin-top: 0.5rem;
    border-radius: 9px;
    background: linear-gradient(
      to right,
      #a32626 0%,
      #7a2f7a 50%,
      #2b6fd6 100%
    );
    box-shadow: 0 0 26px rgba(120, 70, 140, 0.45);
  }

  /* ── what hangs from the bar ── */
  .axis-hang {
    display: flex;
    align-items: flex-start;
    gap: clamp(1rem, 3vw, 2.6rem);
  }
  .hang {
    flex: none;
    display: flex;
    gap: 0.45rem;
    /* tucked up under the bar, so the strings start from it */
    margin-top: -4px;
  }
  .string {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.45rem;
    padding-top: var(--drop);
  }
  /* the thread */
  .string::before {
    content: '';
    position: absolute;
    top: 0;
    bottom: calc(var(--face) / 2);
    left: 50%;
    width: 1.5px;
    margin-left: -0.75px;
    background: rgba(232, 217, 168, 0.4);
  }
  .string img {
    position: relative;
    width: var(--face);
    aspect-ratio: 1;
    border-radius: 50%;
    object-fit: cover;
    border: 2px solid;
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.5);
    transition: transform 0.25s ease;
  }
  .string img:hover {
    transform: scale(1.2);
    z-index: 2;
  }
  .hang-state img {
    border-color: #b23a3a;
    filter: grayscale(1) contrast(1.1) brightness(0.85);
  }
  .hang-liberty img {
    border-color: #4c86e0;
    filter: sepia(0.15);
  }
  .axis-between {
    flex: 1;
    min-width: 0;
    padding-top: 1.5rem;
  }

  /* a phone: the words first, then the two sets of strings side by side */
  @media (max-width: 900px) {
    .axis {
      --face: 2.3rem;
    }
    .axis-hang {
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 0;
    }
    .axis-between {
      order: 3;
      flex: 0 0 100%;
      padding-top: 1.4rem;
    }
    .hang {
      gap: 0.25rem;
    }
    .string {
      gap: 0.25rem;
    }
  }
</style>
