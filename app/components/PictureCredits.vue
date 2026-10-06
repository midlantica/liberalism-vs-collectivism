<script setup lang="ts">
  import { images } from '~/data/images'

  /**
   * Every picture on the site, with its maker and licence. Most are in the
   * public domain; the rest are Creative Commons and are credited here as
   * their licences require.
   */
  const credits = Object.values(images).sort((a, b) =>
    a.title.localeCompare(b.title)
  )
</script>

<template>
  <details class="credits">
    <summary>Picture credits ({{ credits.length }})</summary>
    <p class="credits-note">
      All pictures are from Wikimedia Commons, in the public domain or under the
      Creative Commons licence shown. Each title links to its source.
    </p>
    <ul>
      <li v-for="c in credits" :key="c.src">
        <a :href="c.page" target="_blank" rel="noopener">{{ c.title }}</a>
        — {{ c.artist }} · {{ c.license }}
      </li>
    </ul>
  </details>
</template>

<style scoped>
  .credits {
    max-width: 52rem;
    margin: 4rem auto 0;
    text-align: left;
    font-family: var(--font-ui);
    font-size: 0.8rem;
    line-height: 1.5;
    color: #8d8778;
  }
  summary {
    cursor: pointer;
    text-align: center;
    font-weight: 600;
    letter-spacing: 0.2em;
    text-transform: uppercase;
  }
  .credits-note {
    margin: 1rem 0 0.6rem;
    text-align: center;
  }
  ul {
    margin: 0;
    padding: 0;
    list-style: none;
    columns: 2 18rem;
    column-gap: 2rem;
  }
  li {
    break-inside: avoid;
    margin-bottom: 0.35rem;
  }
  a {
    color: #b5ad9b;
  }
</style>
