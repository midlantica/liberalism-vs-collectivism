<script setup lang="ts">
  /**
   * One number, and the long line it sits on.
   *
   * A headline figure (value + unit) beside a small sparkline of the whole
   * series. The line is drawn once in grey; the part up to `at` is lit, and a
   * dot marks the reading. An optional projection continues it, dashed, and an
   * optional reference line (replacement fertility, say) is drawn across it.
   */
  type Pt = [x: number, y: number]

  const props = defineProps<{
    label: string
    value: string
    unit: string
    series: Pt[]
    /** the x (year) the dot sits on — defaults to the last point */
    at?: number
    /** a dashed continuation, starting from the series' last point */
    projected?: Pt[]
    /** a horizontal reference line */
    refLine?: { value: number; label: string }
    /** top of the scale — defaults to a little above the highest point */
    max?: number
    source?: string
  }>()

  const W = 240
  const H = 54
  const PAD = 5

  const all = computed(() => [...props.series, ...(props.projected ?? [])])
  const x0 = computed(() => all.value[0]![0])
  const x1 = computed(() => all.value.at(-1)![0])
  const top = computed(
    () =>
      props.max ??
      Math.max(...all.value.map((p) => p[1]), props.refLine?.value ?? 0) * 1.08
  )
  const sx = (x: number) =>
    PAD + ((x - x0.value) / (x1.value - x0.value || 1)) * (W - 2 * PAD)
  const sy = (v: number) => H - PAD - (v / top.value) * (H - 2 * PAD)
  const line = (pts: Pt[]) =>
    pts
      .map(
        ([x, v], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)} ${sy(v).toFixed(1)}`
      )
      .join(' ')

  const at = computed(() => props.at ?? props.series.at(-1)![0])
  const soFar = computed(() => props.series.filter(([x]) => x <= at.value))
  const dot = computed(() => {
    const p = soFar.value.at(-1) ?? props.series[0]!
    return { x: sx(p[0]), y: sy(p[1]) }
  })

  const year = (y: number) =>
    y < 0 ? `${-y} BC` : y < 1000 ? `AD ${y}` : String(y)

  const aria = computed(
    () =>
      `${props.label}: ${props.value} ${props.unit}. Chart from ${year(x0.value)} to ${year(x1.value)}.`
  )
</script>

<template>
  <figure class="stat">
    <figcaption>
      <span class="stat-label">{{ label }}</span>
      <b class="stat-num">{{ value }}</b>
      <span class="stat-unit">{{ unit }}</span>
    </figcaption>
    <div class="stat-chart">
      <svg
        class="stat-spark"
        :viewBox="`0 0 ${W} ${H}`"
        role="img"
        :aria-label="aria"
      >
        <line class="s-base" :x1="PAD" :x2="W - PAD" :y1="sy(0)" :y2="sy(0)" />
        <template v-if="refLine">
          <line
            class="s-ref"
            :x1="PAD"
            :x2="W - PAD"
            :y1="sy(refLine.value)"
            :y2="sy(refLine.value)"
          />
          <text class="s-ref-label" :x="W - PAD" :y="sy(refLine.value) - 3">
            {{ refLine.label }}
          </text>
        </template>
        <path class="s-all" :d="line(series)" />
        <path v-if="projected" class="s-proj" :d="line(projected)" />
        <path class="s-sofar" :d="line(soFar)" />
        <circle class="s-dot" :cx="dot.x" :cy="dot.y" r="4.5" />
      </svg>
      <div class="stat-years" aria-hidden="true">
        <span>{{ year(x0) }}</span>
        <span>{{ year(x1) }}</span>
      </div>
    </div>
    <p v-if="source" class="stat-source">{{ source }}</p>
  </figure>
</template>

<style scoped>
  .stat {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: end;
    gap: 0.2rem 1rem;
    margin: 1.1rem 0 0;
    padding-top: 0.8rem;
    border-top: 1px solid rgba(212, 161, 58, 0.22);
  }
  figcaption {
    display: flex;
    flex-direction: column;
    max-width: 11rem;
    font-family: var(--font-ui);
    line-height: 1.1;
  }
  .stat-label,
  .stat-unit {
    font-size: 0.7rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #b9b7b0;
  }
  .stat-num {
    margin: 0.1rem 0;
    font-size: 2.5rem;
    font-weight: 800;
    letter-spacing: 0.01em;
    line-height: 1;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    color: var(--cream);
  }
  .stat-chart {
    max-width: 15rem;
  }
  .stat-spark {
    display: block;
    width: 100%;
    height: auto;
    overflow: visible;
  }
  .stat-years {
    display: flex;
    justify-content: space-between;
    margin-top: 0.15rem;
    font-family: var(--font-ui);
    font-size: 0.62rem;
    letter-spacing: 0.1em;
    color: #8f887a;
  }
  .s-base {
    stroke: rgba(255, 255, 255, 0.16);
    stroke-width: 1;
  }
  .s-ref {
    stroke: rgba(122, 168, 240, 0.7);
    stroke-width: 1;
    stroke-dasharray: 3 3;
  }
  .s-ref-label {
    fill: #9dbcf0;
    font-family: var(--font-ui);
    font-size: 9px;
    letter-spacing: 0.08em;
    text-anchor: end;
    text-transform: uppercase;
  }
  .s-all,
  .s-sofar,
  .s-proj {
    fill: none;
    stroke-width: 2;
    stroke-linejoin: round;
    stroke-linecap: round;
    vector-effect: non-scaling-stroke;
  }
  .s-all {
    stroke: rgba(255, 255, 255, 0.2);
  }
  .s-proj {
    stroke: #e2574c;
    stroke-dasharray: 4 4;
    opacity: 0.75;
  }
  .s-sofar {
    stroke: #e2574c;
  }
  .s-dot {
    fill: #e2574c;
    stroke: #100f0e;
    stroke-width: 2;
  }
  .stat-source {
    grid-column: 1 / -1;
    margin: 0.35rem 0 0;
    font-family: var(--font-ui);
    font-size: 0.66rem;
    letter-spacing: 0.04em;
    line-height: 1.35;
    color: #8f887a;
  }
</style>
