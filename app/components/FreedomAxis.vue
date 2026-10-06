<script setup lang="ts">
  import { images } from '~/data/images'

  /**
   * THE AXIS — total state at one end, liberty at the other, and the people
   * who stood at each. Shown on the introduction and again at the very end,
   * so the page closes where it opened.
   * Faces are the `p-…` portraits in data/images.ts; reorder or cut freely.
   */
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
    ['p-reagan', 'Ronald Reagan'],
  ]
  const faces = (list: Array<[string, string]>) =>
    list
      .filter(([key]) => images[key])
      .map(([key, name]) => ({ key, name, src: images[key]!.src }))
</script>

<template>
  <div class="axis">
    <div class="axis-end end-state">
      <div class="medley">
        <img
          v-for="f in faces(tyrants)"
          :key="f.key"
          :src="f.src"
          :alt="f.name"
          :title="f.name"
          loading="lazy"
        />
      </div>
      <p class="end-name">Total State</p>
      <p class="end-sub">tyranny · collectivism</p>
    </div>

    <div class="axis-bar" aria-hidden="true" />

    <div class="axis-end end-liberty">
      <div class="medley">
        <img
          v-for="f in faces(heroes)"
          :key="f.key"
          :src="f.src"
          :alt="f.name"
          :title="f.name"
          loading="lazy"
        />
      </div>
      <p class="end-name">Liberty</p>
      <p class="end-sub">small government · big individual</p>
    </div>
  </div>
</template>

<style scoped>
  .axis {
    display: grid;
    grid-template-columns: 1fr 1fr;
    column-gap: 2rem;
    width: min(62rem, 100%);
    margin: 0 auto;
  }
  .axis-bar {
    grid-column: 1 / -1;
    grid-row: 2;
    height: 18px;
    margin: 1.1rem 0 0.9rem;
    border-radius: 9px;
    background: linear-gradient(
      to right,
      #a32626 0%,
      #7a2f7a 50%,
      #2b6fd6 100%
    );
    box-shadow: 0 0 26px rgba(120, 70, 140, 0.45);
  }
  .axis-end {
    display: contents;
  }
  .medley {
    grid-row: 1;
    display: flex;
    flex-wrap: wrap;
    align-content: flex-end;
    gap: 0.35rem;
  }
  .end-state .medley {
    grid-column: 1;
    justify-content: flex-start;
  }
  .end-liberty .medley {
    grid-column: 2;
    justify-content: flex-end;
  }
  .medley img {
    width: clamp(2.9rem, 5.2vw, 4.3rem);
    aspect-ratio: 1;
    border-radius: 50%;
    object-fit: cover;
    border: 2px solid;
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.5);
    transition: transform 0.25s ease;
  }
  .medley img:hover {
    transform: scale(1.18);
    z-index: 1;
  }
  .end-state .medley img {
    border-color: #b23a3a;
    filter: grayscale(1) contrast(1.1) brightness(0.85);
  }
  .end-liberty .medley img {
    border-color: #4c86e0;
    filter: sepia(0.15);
  }
  .end-name,
  .end-sub {
    margin: 0;
    font-family: var(--font-ui);
    text-transform: uppercase;
  }
  .end-name {
    grid-row: 3;
    font-size: clamp(1.3rem, 2.6vw, 1.9rem);
    font-weight: 700;
    letter-spacing: 0.12em;
  }
  .end-sub {
    grid-row: 4;
    font-size: clamp(0.8rem, 1.3vw, 1rem);
    font-weight: 500;
    letter-spacing: 0.1em;
    color: #a39b8a;
  }
  .end-state .end-name,
  .end-state .end-sub {
    grid-column: 1;
    text-align: left;
  }
  .end-liberty .end-name,
  .end-liberty .end-sub {
    grid-column: 2;
    text-align: right;
  }
  .end-state .end-name {
    color: #d97070;
  }
  .end-liberty .end-name {
    color: #7aa8f0;
  }

  @media (max-width: 760px) {
    .axis {
      column-gap: 0.8rem;
    }
    .medley {
      gap: 0.2rem;
    }
    .medley img {
      width: 2.3rem;
      border-width: 1.5px;
    }
  }
</style>
