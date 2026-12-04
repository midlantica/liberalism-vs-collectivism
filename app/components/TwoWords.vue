<script setup lang="ts">
  /**
   * The two words in the site's name, said plainly where the road forks in
   * 1789: after Locke and the Founders, before the French Revolution, so the
   * reader has met both by now. A screen of its own, set like the intro:
   * someone else on the left in red, you on the right in blue, both centred
   * so the paragraphs read evenly. The line under them answers the first
   * objection: working together is not Collectivism; the difference is
   * choice against force.
   *
   * Kay Pho Du draws a curly apostrophe like an accent, so the body text here
   * uses straight ones.
   */
</script>

<template>
  <section class="two-words" aria-labelledby="two-words-title">
    <h2 id="two-words-title" class="kicker">The two words</h2>
    <div class="pair">
      <div class="word word-else">
        <h3>Collectivism</h3>
        <p>
          The group comes before the person. Someone else (a pharaoh, a king, a
          Party, the state) decides what the group needs, and the law makes you
          give it.
        </p>
      </div>
      <div class="word word-you">
        <h3>Liberalism</h3>
        <p>
          The person comes first. In its first sense, Locke's and the Founders',
          it means you rule yourself: your life, your work, your faith and what
          you earn are your own, and the law guards them equally for everyone.
        </p>
      </div>
    </div>
    <p class="choice">
      Working together is not Collectivism. Families, churches, clubs and
      charities are collective too, and so is any work that people of good faith
      take on together. All of it is free, because you choose it.
      <b>The difference is choice against force.</b>
    </p>
  </section>
</template>

<style scoped>
  .two-words {
    --else: #e98080;
    --you: #8fb4f0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    min-height: calc(100vh - var(--rail-h));
    min-height: calc(100svh - var(--rail-h));
    /* the Enlightenment's title bar hangs over the top as it scrolls away */
    padding: clamp(6rem, 14vh, 8.5rem) clamp(1.4rem, 5vw, 4.4rem)
      clamp(2.4rem, 7vh, 4.6rem);
    /* the intro's two glows, red behind Collectivism, blue behind Liberalism */
    background:
      radial-gradient(
        ellipse 42% 55% at 18% 42%,
        rgba(163, 32, 32, 0.26),
        transparent 70%
      ),
      radial-gradient(
        ellipse 42% 55% at 82% 42%,
        rgba(43, 95, 208, 0.24),
        transparent 70%
      ),
      #171412;
    text-align: center;
  }
  p,
  h2,
  h3 {
    margin: 0;
  }
  .kicker {
    font-family: var(--font-ui);
    font-size: clamp(0.85rem, 2.2vh, 1.04rem);
    font-weight: 600;
    letter-spacing: 0.3em;
    text-transform: uppercase;
    color: var(--gold);
  }
  .pair {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: clamp(1.6rem, 5vw, 4.4rem);
    max-width: 60rem;
    margin: clamp(1rem, 3vh, 1.8rem) auto 0;
  }
  h3 {
    font-family: var(--font-headline);
    font-size: clamp(1.9rem, 4.4vw, 2.8rem);
    font-weight: 600;
    line-height: 1;
  }
  .word-else h3 {
    color: var(--else);
  }
  .word-you h3 {
    color: var(--you);
  }
  .word p {
    margin-top: 0.55em;
    font-family: var(--font-body);
    font-size: clamp(0.98rem, 1.5vw, 1.12rem);
    line-height: 1.55;
    color: var(--cream-text);
    text-wrap: balance;
  }
  .choice {
    max-width: 40rem;
    margin: clamp(1.6rem, 4.4vh, 2.6rem) auto 0;
    padding-top: clamp(1.2rem, 3.4vh, 1.9rem);
    border-top: 1px solid color-mix(in srgb, var(--gold) 45%, transparent);
    font-family: var(--font-body);
    font-size: clamp(1rem, 1.6vw, 1.18rem);
    line-height: 1.55;
    color: var(--cream-text);
    text-wrap: balance;
  }
  .choice b {
    display: block;
    margin-top: 0.4em;
    font-family: var(--font-headline);
    font-size: 1.45em;
    font-weight: 600;
    letter-spacing: 0.02em;
    color: var(--gold-hi);
  }

  @media (max-width: 640px) {
    .pair {
      grid-template-columns: minmax(0, 1fr);
      gap: 1.6rem;
    }
  }
</style>
