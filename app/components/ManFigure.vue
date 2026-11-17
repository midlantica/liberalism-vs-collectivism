<script setup lang="ts">
  /**
   * One figure from THE MARCH (see data/march.ts), drawn in currentColor so
   * the parent decides whether he is lit, dimmed, or red.
   */
  import { FIGURES, STAR, type Standing } from '~/data/march'

  const props = defineProps<{ is: Standing }>()

  const f = computed(() => FIGURES[props.is])

  const toPath = (lines: [number, number][][]) =>
    lines.map((l) => 'M' + l.map((p) => p.join(' ')).join('L')).join('')

  const limbs = computed(() => toPath(f.value.limbs))
  const torso = computed(() => toPath([f.value.torso]))

  /** a peaked cap over the head: low rounded crown, visor forward */
  const cap = computed(() => {
    const [x, y, r] = f.value.head
    return {
      d:
        `M${x - r - 0.8} ${y - 1}` +
        `Q${x - r - 0.5} ${y - r - 1.6} ${x} ${y - r - 1.4}` +
        `Q${x + r + 0.6} ${y - r - 1.6} ${x + r + 0.8} ${y - 1}` +
        `L${x + r + 4.5} ${y - 0.2}L${x + r + 4.5} ${y + 0.8}L${x - r - 0.8} ${y + 0.3}Z`,
      star: `translate(${x + 1.2} ${y - 3.2}) scale(0.58)`,
    }
  })
</script>

<template>
  <svg class="man-figure" viewBox="0 0 48 64" aria-hidden="true">
    <g
      :transform="f.mirror ? 'matrix(-1 0 0 1 48 0)' : undefined"
      fill="none"
      stroke="currentColor"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path v-if="f.fill" :d="f.fill" fill="currentColor" stroke="none" />
      <path :d="limbs" stroke-width="5" />
      <path :d="torso" stroke-width="9.5" />
      <circle
        :cx="f.head[0]"
        :cy="f.head[1]"
        :r="f.head[2]"
        fill="currentColor"
        stroke="none"
      />
      <path v-if="f.line" :d="f.line" stroke-width="2.2" />
      <path v-if="f.band" :d="f.band" stroke-width="3" stroke-linecap="butt" />
      <path
        v-if="f.block"
        :d="f.block"
        stroke-width="5"
        stroke-linecap="butt"
      />
      <path
        v-if="f.chain"
        :d="f.chain"
        stroke-width="2.4"
        stroke-dasharray="0.01 2.6"
      />
      <template v-if="f.cap">
        <path :d="cap.d" fill="currentColor" stroke="none" />
        <path :transform="cap.star" :d="STAR" class="mf-star" stroke="none" />
      </template>
    </g>
  </svg>
</template>

<style scoped>
  .man-figure {
    display: block;
    height: 100%;
    width: auto;
    aspect-ratio: 48 / 64;
    overflow: visible;
  }
  .mf-star {
    fill: #ffd54a;
  }
</style>
