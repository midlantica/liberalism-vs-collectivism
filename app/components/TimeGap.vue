<script setup lang="ts">
  /**
   * A stretch of the road where nothing is marked — because, for the man in
   * the field, nothing changed. Placed between two events that lie centuries
   * apart, so the reader feels the distance instead of skipping it.
   */
  const props = defineProps<{ years: number; index: number }>()

  /** round to something a person would say: 1,346 → "1,350" */
  const said = computed(() => {
    const y = props.years
    const step = y >= 1000 ? 50 : y >= 300 ? 10 : 5
    return (Math.round(y / step) * step).toLocaleString('en-US')
  })

  const generations = computed(() => Math.round(props.years / 25))

  const lines = [
    'Nothing changes for the man in the field.',
    'Kings come and go. The plough stays where it is.',
    'The names of the masters change. The work does not.',
    'Born bound, died bound, and their children after them.',
  ]
  const line = computed(() => lines[props.index % lines.length])
</script>

<template>
  <div class="time-gap" aria-label="Time passes">
    <span class="tg-rule" aria-hidden="true" />
    <p class="tg-years">{{ said }} years pass</p>
    <p class="tg-line">{{ generations }} generations. {{ line }}</p>
    <span class="tg-rule" aria-hidden="true" />
  </div>
</template>

<style scoped>
  .time-gap {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    /* the gap itself is tall: the reader has to scroll through the centuries */
    padding: clamp(5rem, 16vh, 10rem) 1rem;
    text-align: center;
  }
  .tg-rule {
    width: 1px;
    height: 2.6rem;
    background: linear-gradient(
      180deg,
      transparent,
      color-mix(in srgb, var(--era-accent) 60%, transparent),
      transparent
    );
  }
  .tg-years {
    margin: 0;
    padding: 0.2rem 0.9rem;
    font-family: var(--font-ui);
    font-size: 0.86rem;
    font-weight: 700;
    letter-spacing: 0.3em;
    text-transform: uppercase;
    color: var(--era-accent);
    /* sits on the spine, so it needs ground of its own to be read against */
    background: var(--era-chip, rgba(12, 11, 10, 0.82));
    border-radius: 999px;
  }
  .tg-line {
    margin: 0;
    max-width: 24rem;
    padding: 0.15rem 0.7rem;
    font-size: 0.95rem;
    font-style: italic;
    line-height: 1.5;
    color: var(--era-muted);
    background: var(--era-chip, rgba(12, 11, 10, 0.82));
    border-radius: 6px;
  }

  @media (max-width: 760px) {
    .time-gap {
      align-items: flex-start;
      padding-left: 3rem;
      text-align: left;
    }
    .tg-rule {
      display: none;
    }
  }
</style>
