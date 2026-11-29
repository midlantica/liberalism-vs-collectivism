<script setup lang="ts">
  import { pieces } from '~/utils/sourcesText'
  import { typo } from '~/utils/typo'

  /** A line of source text, with its web addresses and [KEY] references linked. */
  const props = defineProps<{ text: string; keys: Set<string> }>()
  const parts = computed(() => pieces(typo(props.text), props.keys))
</script>

<template>
  <span
    ><template v-for="(p, i) in parts" :key="i"
      ><a
        v-if="p.kind === 'url'"
        :href="p.href"
        target="_blank"
        rel="noopener"
        class="src-url"
        >{{ p.text }}</a
      ><a v-else-if="p.kind === 'key'" :href="p.href" class="src-key">{{
        p.text
      }}</a
      ><template v-else>{{ p.text }}</template></template
    ></span
  >
</template>

<style scoped>
  .src-url {
    color: #cbc9c2;
    word-break: break-word;
  }
  .src-key {
    color: var(--gold);
    text-decoration: none;
    font-family: var(--font-ui);
    font-weight: 600;
    letter-spacing: 0.02em;
  }
  .src-key:hover {
    text-decoration: underline;
  }
</style>
