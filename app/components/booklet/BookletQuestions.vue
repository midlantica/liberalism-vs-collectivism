<script setup lang="ts">
  /**
   * WHICH WAY IS UP? — the three questions, one element that comes back on
   * every page that asks them. Asked alone at the start and on the back
   * cover; answered on the pages of the walk; and where an answer is left
   * blank, a white box for the child to write their own in, in pencil or pen.
   *
   * Colours and sizes come from the page around it:
   *   --q-gold   the numbered rings        --q-text  questions
   *   --q-answer answers                   --no / --yes  "No." and "Yes."
   *   --q-size / --a-size / --num-size
   */
  defineProps<{
    items: { q: string; a?: string }[]
    /** 'ask': the questions alone; 'answer': each with its answer or a box */
    mode: 'ask' | 'answer'
  }>()

  /** "No." in the state's red, "Yes." in liberty's blue */
  function tone(a: string) {
    if (/^no\b/i.test(a)) return 'no'
    if (/^yes\b/i.test(a)) return 'yes'
    return ''
  }
</script>

<template>
  <ol class="three" :class="mode">
    <li v-for="(it, i) in items" :key="i">
      <span class="num">{{ i + 1 }}</span>
      <span class="q">{{ it.q }}</span>
      <template v-if="mode === 'answer'">
        <span v-if="it.a" class="a" :class="tone(it.a)">{{ it.a }}</span>
        <span v-else class="box" />
      </template>
    </li>
  </ol>
</template>

<style scoped>
  .three {
    margin: 0;
    padding: 0;
    list-style: none;
    display: grid;
    align-items: center;
    font-family: var(--font-headline);
    font-weight: 700;
    line-height: 1;
    text-align: left;
  }
  /* each question a row, the rings, questions and answers each a column */
  .three li {
    display: contents;
  }
  .three.ask {
    grid-template-columns: auto auto;
    justify-content: center;
    column-gap: 0.4em;
    row-gap: 0.26em;
    font-size: var(--q-size, 54px);
    /* the ring as tall as a capital letter, more or less */
    --num-size: calc(var(--q-size, 54px) * 0.8);
  }
  .three.answer {
    grid-template-columns: auto auto 1fr;
    column-gap: 14px;
    row-gap: 9px;
  }

  .num {
    display: grid;
    place-items: center;
    width: var(--num-size, 30px);
    height: var(--num-size, 30px);
    border: 2px solid var(--q-gold, #d4a13a);
    border-radius: 50%;
    font-size: calc(var(--num-size, 30px) * 0.56);
    color: var(--q-gold, #d4a13a);
  }
  .ask .num {
    translate: 0 -0.03em;
  }
  .q {
    color: var(--q-text, var(--cream));
  }
  .answer .q {
    padding-right: 14px;
    font-size: var(--q-size, 24px);
  }
  .a {
    font-size: var(--a-size, 28px);
    color: var(--q-answer, var(--q-text, var(--cream)));
  }
  .a.no {
    color: var(--no);
  }
  .a.yes {
    color: var(--yes);
  }
  /* room for a seven-year-old's handwriting: half an inch high */
  .box {
    height: 0.5in;
    background: #fff;
    border-radius: 6px;
  }
</style>
