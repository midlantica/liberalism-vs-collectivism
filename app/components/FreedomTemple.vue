<template>
  <!-- The inheritance and what may yet be done with it: a temple, and a rocket
       climbing out from behind it. Drawn here, not exported — edit freely. -->
  <svg
    class="temple"
    viewBox="0 0 420 330"
    role="img"
    aria-label="A Greek temple, with a rocket rising behind it"
  >
    <defs>
      <linearGradient id="t-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#10172e" />
        <stop offset="0.7" stop-color="#2a2238" />
        <stop offset="1" stop-color="#5a2a24" />
      </linearGradient>
      <linearGradient id="t-flame" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fff6c8" />
        <stop offset="0.35" stop-color="#ffb43c" />
        <stop offset="1" stop-color="#e2452c" stop-opacity="0" />
      </linearGradient>
      <linearGradient id="t-stone" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#cfc6b0" />
        <stop offset="0.45" stop-color="#f3ecda" />
        <stop offset="1" stop-color="#b9b09a" />
      </linearGradient>
    </defs>

    <rect width="420" height="330" rx="8" fill="url(#t-sky)" />
    <g fill="#fff" opacity="0.8">
      <circle cx="40" cy="38" r="1.2" />
      <circle cx="96" cy="72" r="0.9" />
      <circle cx="150" cy="26" r="1.1" />
      <circle cx="338" cy="44" r="1.3" />
      <circle cx="380" cy="96" r="0.9" />
      <circle cx="300" cy="18" r="0.8" />
      <circle cx="62" cy="120" r="0.8" />
      <circle cx="372" cy="150" r="1" />
    </g>

    <!-- the rocket, climbing from behind the pediment -->
    <g class="rocket">
      <path
        class="flame"
        d="M252 150 q8 60 -2 150 q-12 -90 -14 -150 z"
        fill="url(#t-flame)"
      />
      <path
        d="M244 60 c10 14 14 36 14 58 v34 h-28 v-34 c0 -22 4 -44 14 -58z"
        fill="#f4f1ea"
      />
      <path
        d="M244 60 c5 7 9 16 11 26 h-22 c2 -10 6 -19 11 -26z"
        fill="#c8362a"
      />
      <circle
        cx="244"
        cy="106"
        r="6"
        fill="#2b6fd6"
        stroke="#9fb9e6"
        stroke-width="1.5"
      />
      <path d="M230 128 l-12 26 h12z M258 128 l12 26 h-12z" fill="#c8362a" />
    </g>

    <!-- the temple -->
    <g>
      <path d="M70 168 L210 112 L350 168 Z" fill="url(#t-stone)" />
      <path d="M96 164 L210 122 L324 164 Z" fill="#a89f88" opacity="0.5" />
      <rect x="66" y="168" width="288" height="16" fill="url(#t-stone)" />
      <rect x="66" y="184" width="288" height="5" fill="#9c937d" />
      <g fill="url(#t-stone)">
        <rect x="80" y="189" width="20" height="92" />
        <rect x="128" y="189" width="20" height="92" />
        <rect x="176" y="189" width="20" height="92" />
        <rect x="224" y="189" width="20" height="92" />
        <rect x="272" y="189" width="20" height="92" />
        <rect x="320" y="189" width="20" height="92" />
      </g>
      <g fill="#8f8672" opacity="0.55">
        <rect x="87" y="194" width="2" height="84" />
        <rect x="135" y="194" width="2" height="84" />
        <rect x="183" y="194" width="2" height="84" />
        <rect x="231" y="194" width="2" height="84" />
        <rect x="279" y="194" width="2" height="84" />
        <rect x="327" y="194" width="2" height="84" />
      </g>
      <rect x="62" y="281" width="296" height="10" fill="url(#t-stone)" />
      <rect x="50" y="291" width="320" height="10" fill="#d8cfb9" />
      <rect x="38" y="301" width="344" height="10" fill="#c2b9a3" />
    </g>
  </svg>
</template>

<style scoped>
  .temple {
    display: block;
    width: 100%;
    height: auto;
    box-shadow: 0 12px 34px rgba(0, 0, 0, 0.5);
    border-radius: 8px;
  }
  /* it never quite leaves: always climbing */
  .rocket {
    animation: climb 9s cubic-bezier(0.45, 0, 0.7, 1) infinite;
  }
  .flame {
    transform-origin: 244px 150px;
    animation: flicker 0.16s steps(2) infinite;
  }
  @keyframes climb {
    0% {
      transform: translateY(74px);
      opacity: 0;
    }
    12% {
      opacity: 1;
    }
    85% {
      opacity: 1;
    }
    100% {
      transform: translateY(-150px);
      opacity: 0;
    }
  }
  @keyframes flicker {
    50% {
      transform: scaleY(0.86) scaleX(1.1);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .rocket,
    .flame {
      animation: none;
    }
  }
</style>
