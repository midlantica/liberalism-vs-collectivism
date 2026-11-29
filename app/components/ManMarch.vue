<script setup lang="ts">
  /**
   * THE MARCH, as a strip in the era header: the whole road, with the common
   * man of this age lit. A forked age lights two. Once the Party's man exists
   * he joins the end of the row, facing back the way the others came.
   */
  import type { CommonMan } from '~/data/eras'
  import { MARCH, type Standing } from '~/data/march'

  const props = defineProps<{ men: CommonMan[] }>()

  const slots = computed(() => {
    const road: Standing[] = props.men.some((m) => m.figure === 'party')
      ? [...MARCH, 'party']
      : MARCH
    return road.map((is) => {
      const man = props.men.find((m) => m.figure === is)
      return { is, state: !man ? 'dim' : man.doubt ? 'doubt' : 'lit' }
    })
  })
</script>

<template>
  <span class="man-march" aria-hidden="true">
    <ManFigure
      v-for="s in slots"
      :key="s.is"
      :is="s.is"
      :class="[s.state, { party: s.is === 'party' }]"
    />
  </span>
</template>

<style scoped>
  .man-march {
    display: inline-flex;
    align-items: flex-end;
    gap: 0.1em;
    height: 1.7em;
  }
  /* dimmed with opacity on the whole figure, never an rgba colour: with rgba
     each stroke is see-through on its own, and darkens wherever a limb
     crosses the body */
  .man-march > * {
    color: #b9b7b0;
    opacity: 0.28;
  }
  .man-march > .lit,
  .man-march > .doubt {
    color: var(--cream);
    opacity: 1;
  }
  .man-march > .party.lit,
  .man-march > .party.doubt {
    color: #e0564e;
  }
  /* the open question: lit, but only half */
  .man-march > .doubt {
    opacity: 0.55;
  }
</style>
