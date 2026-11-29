<script setup lang="ts">
  defineProps<{
    modelValue: 'both' | 'world' | 'america'
    visible: boolean
  }>()

  const emit = defineEmits<{
    (e: 'update:modelValue', v: 'both' | 'world' | 'america'): void
  }>()

  const options = [
    { value: 'world' as const, label: '🌍 World' },
    { value: 'both' as const, label: 'Both' },
    { value: 'america' as const, label: '🇺🇸 America' },
  ]
</script>

<template>
  <Transition name="toggle-fade">
    <div
      v-if="visible"
      class="track-toggle"
      role="group"
      aria-label="Timeline lane focus"
    >
      <button
        v-for="opt in options"
        :key="opt.value"
        class="opt"
        :class="{ active: modelValue === opt.value }"
        type="button"
        @click="emit('update:modelValue', opt.value)"
      >
        {{ opt.label }}
      </button>
    </div>
  </Transition>
</template>

<style scoped>
  .track-toggle {
    position: fixed;
    /* centred on the content column, and clear of the rail's bottom strip */
    bottom: calc(1.4rem + var(--rail-h));
    left: calc((100% + var(--rail-w)) / 2);
    transform: translateX(-50%);
    z-index: 40;
    display: flex;
    gap: 2px;
    padding: 4px;
    border-radius: 999px;
    background: rgba(10, 8, 14, 0.78);
    border: 1px solid rgba(255, 255, 255, 0.12);
    backdrop-filter: blur(8px);
    box-shadow: 0 4px 24px rgba(0, 0, 0, 0.45);
  }
  .opt {
    appearance: none;
    border: none;
    background: transparent;
    color: rgba(235, 230, 240, 0.6);
    font-family: var(--font-ui);
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    padding: 0.42rem 0.95rem;
    border-radius: 999px;
    cursor: pointer;
    transition:
      background 0.25s ease,
      color 0.25s ease;
  }
  .opt:hover {
    color: rgba(235, 230, 240, 0.9);
  }
  .opt.active {
    background: rgba(255, 255, 255, 0.14);
    color: #f2eee8;
  }

  .toggle-fade-enter-active,
  .toggle-fade-leave-active {
    transition:
      opacity 0.35s ease,
      transform 0.35s ease;
  }
  .toggle-fade-enter-from,
  .toggle-fade-leave-to {
    opacity: 0;
    transform: translateX(-50%) translateY(14px);
  }
</style>
