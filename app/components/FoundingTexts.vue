<script setup lang="ts">
  import {
    foundingTexts,
    headingSubjects,
    type FoundingBlock,
    type FoundingChange,
    type FoundingText,
  } from '~/data/founding'
  import { images } from '~/data/images'
  import {
    foundingPath,
    foundingTitle,
    spotsFor,
    type FoundingSpot,
  } from '~/utils/foundingLinks'

  /**
   * THE FOUNDING TEXTS — the last section's three plates: a photograph of
   * each parchment. Choosing one opens the whole text on a sheet of its own,
   * in the original spelling, with its signers. Close with the X, Escape, or a
   * click off the sheet. The texts live in data/founding.ts; the timeline's
   * cards open them too, through useFounding().
   *
   * The Constitution reads two ways. As it stands today (the default): the
   * amendments' changes set in place (data/founding.ts, `changes`), the old
   * words gone and the new read plainly, then all 27 amendments after the
   * signers. Show changes marks it like a redline: the old words struck
   * through, the new in blue, each with a link to the amendment that made the
   * change. As signed in 1787: the parchment's text alone. A Contents menu
   * jumps to any article, section or amendment.
   *
   * The parchment's picture at the top of the sheet opens full screen, the
   * larger copy fetched only then (data/images.ts, `full`). Close with the X,
   * Escape, or a click off the picture.
   *
   * Every article, section and amendment has an address of its own
   * (utils/foundingLinks.ts): while the sheet is open the address bar follows
   * the place being read, Share sends it, and each heading's link sends that
   * heading's.
   */

  const sheet = ref<HTMLDialogElement | null>(null)
  const shown = ref<FoundingText | null>(null)
  const body = ref<HTMLElement | null>(null)
  const titleId = useId()
  const menuId = useId()

  /** 'today': every block, amendments and all; 'signed': as first signed */
  const view = ref<'today' | 'signed'>('today')
  /** today's text with the changes shown: the old struck, the new in blue */
  const marked = ref(false)
  const menuOpen = ref(false)
  const asSigned = computed(
    () => !!shown.value?.amended && view.value === 'signed'
  )
  /** today's reading: the amendments' changes set in place */
  const changes = computed(() =>
    shown.value?.amended && view.value === 'today'
      ? shown.value.amended.changes
      : []
  )
  const showMarks = computed(() => changes.value.length > 0 && marked.value)

  const { $track } = useNuxtApp()
  /**
   * Open a text: at its first line, or at a place in it, read today (with
   * the changes marked or not) or as signed.
   */
  function open(
    t: FoundingText,
    at: { part?: string; signed?: boolean; marked?: boolean } = {}
  ) {
    const spot = at.part
      ? spotsFor(t).find((s) => s.path === at.part)
      : undefined
    // as signed ends before the Amendments: a place after that reads today
    const end = t.blocks.findIndex((b) => 'part' in b)
    const signed =
      !!at.signed && !!t.amended && !(spot && end >= 0 && spot.i >= end)
    shown.value = t
    view.value = signed ? 'signed' : 'today'
    marked.value = !!at.marked && !!t.amended && !signed
    menuOpen.value = false
    current.value = spot
    pinned = spot
    if (!sheet.value?.open) sheet.value?.showModal()
    isOpen.value = true
    nextTick(() => {
      if (spot) go(spot.i, false)
      else body.value?.scrollTo(0, 0)
    })
    $track?.('act', `read-${t.id}`)
  }
  function close() {
    sheet.value?.close()
  }
  /** shut, however it was shut: the address goes back to the page's */
  function onClosed() {
    isOpen.value = false
    current.value = undefined
    menuOpen.value = false
  }
  /** the dialog itself is only ever the target when the click lands off the sheet */
  function closeFromBackdrop(event: MouseEvent) {
    if (event.target === sheet.value) close()
  }
  /** Escape shuts the contents first, then the sheet */
  function onCancel(event: Event) {
    if (!menuOpen.value) return
    event.preventDefault()
    menuOpen.value = false
  }

  function setView(v: 'today' | 'signed') {
    if (view.value === v) return
    view.value = v
    if (v === 'signed') $track?.('act', `read-${shown.value?.id}-as-signed`)
  }
  function toggleMarks() {
    marked.value = !marked.value
    if (marked.value) $track?.('act', `read-${shown.value?.id}-changes`)
  }

  /** as signed: the blocks before the Amendments */
  const blocks = computed<FoundingBlock[]>(() => {
    const all = shown.value?.blocks ?? []
    if (!asSigned.value) return all
    const k = all.findIndex((b) => 'part' in b)
    return k < 0 ? all : all.slice(0, k)
  })
  const date = computed(() =>
    asSigned.value ? shown.value?.amended?.signed : shown.value?.date
  )

  // ── the changes, set in place ──
  /**
   * A run of a paragraph: as written, cut (struck, or gone), added (blue, or
   * plain), or the link to the amendment that made the change.
   */
  type Seg = {
    text: string
    kind?: 'cut' | 'added' | 'link'
    by?: string
  }
  const linkText = (c: FoundingChange) =>
    `${c.verb ?? 'Changed by'} Amendment ${c.by}`
  /** a paragraph, cut and added to where the amendments changed it */
  function setIn(text: string): Seg[] {
    let out: Seg[] = [{ text }]
    for (const c of changes.value) {
      const at = c.old ?? c.after
      if (!at) continue
      out = out.flatMap((s) => {
        const k = s.kind ? -1 : s.text.indexOf(at)
        if (k < 0) return [s]
        const end = k + at.length
        const runs: Seg[] = [{ text: s.text.slice(0, c.old ? k : end) }]
        if (c.old) runs.push({ text: c.old, kind: 'cut' })
        // a space before the new words when they follow the old, or are added
        if (c.new)
          runs.push({
            text: (c.old ? '' : ' ') + c.new,
            kind: 'added',
          })
        runs.push({ text: linkText(c), kind: 'link', by: c.by })
        runs.push({ text: s.text.slice(end) })
        return runs.filter((x) => x.text)
      })
    }
    return out
  }
  /** the blocks of an amendment repealed whole, and the one that repealed it */
  const repealed = computed(() => {
    const at = new Map<number, FoundingChange>()
    for (const c of changes.value) {
      if (!c.repeals) continue
      let inside = false
      for (const [i, b] of blocks.value.entries()) {
        if ('h' in b && b.h.startsWith('Amendment ')) {
          inside = b.h === `Amendment ${c.repeals}`
          continue
        }
        if (inside && ('p' in b || 'h' in b)) at.set(i, c)
      }
    }
    return at
  })
  /**
   * Each paragraph's runs for the reading: with the changes shown, all of
   * them (a space between old and new); without, the old words and links
   * dropped and the new read as the text. Empty: the paragraph is gone today.
   */
  const paragraphs = computed(() => {
    const out = new Map<number, Seg[]>()
    const repeal = repealed.value
    const last = Math.max(-1, ...repeal.keys())
    for (const [i, b] of blocks.value.entries()) {
      if (!('p' in b)) continue
      const r = repeal.get(i)
      let runs: Seg[] = r
        ? [
            { text: b.p, kind: 'cut' },
            ...(i === last
              ? [{ text: linkText(r), kind: 'link' as const, by: r.by }]
              : []),
          ]
        : setIn(b.p)
      if (showMarks.value) {
        runs = runs.flatMap((x, k) =>
          x.kind === 'added' && runs[k - 1]?.kind === 'cut'
            ? [{ text: ' ' }, x]
            : [x]
        )
      } else {
        runs = runs
          .filter((x) => x.kind !== 'cut' && x.kind !== 'link')
          .map((x) => ({ text: x.text }))
      }
      out.set(i, runs)
    }
    return out
  })
  /** a section heading of a repealed amendment: struck, or gone today */
  const headingGone = (i: number) => repealed.value.has(i) && !showMarks.value

  // ── the contents ──
  interface Entry {
    i: number
    label: string
    subject?: string
    sections: { i: number; n: string }[]
  }
  const contents = computed(() => {
    const top: Entry[] = []
    const amendments: Entry[] = []
    let article: Entry | null = null
    for (const [i, b] of blocks.value.entries()) {
      if ('p' in b && b.lead) {
        top.push({ i, label: 'The Preamble', sections: [] })
      } else if ('h' in b) {
        const art = b.h.match(/^Article\. ([IVX]+)\.$/)
        const am = b.h.match(/^Amendment ([IVXL]+)$/)
        const sec = b.h.match(/^Section\. (\d+)\.$/)
        if (art) {
          article = {
            i,
            label: `Article ${art[1]}`,
            subject: headingSubjects[b.h],
            sections: [],
          }
          top.push(article)
        } else if (am) {
          article = null
          amendments.push({
            i,
            label: am[1]!,
            subject: headingSubjects[b.h],
            sections: [],
          })
        } else if (sec && article) {
          article.sections.push({ i, n: sec[1]! })
        }
      } else if ('signers' in b) {
        article = null
        top.push({ i, label: 'The Signers', sections: [] })
      }
    }
    // the Declaration reads straight through: no contents
    return amendments.length || top.length > 3 ? { top, amendments } : null
  })
  /** where each amendment's heading is, to jump to it from a struck passage */
  const amendmentAt = computed(
    () => new Map(contents.value?.amendments.map((a) => [a.label, a.i]) ?? [])
  )

  const anchor = (i: number) => `${shown.value?.id}-${i}`
  /** scroll the sheet to a block, and light it up for a moment */
  function go(i: number | undefined, smooth = true) {
    menuOpen.value = false
    if (i === undefined || !body.value) return
    const el = body.value.querySelector<HTMLElement>(`#${anchor(i)}`)
    if (!el) return
    // the address names where the reader went, while it is in view
    pinned = spotAt.value.get(i) ?? pinned
    if (spotAt.value.has(i)) current.value = spotAt.value.get(i)
    body.value.scrollTo({
      top: el.offsetTop - 10,
      behavior: smooth ? 'smooth' : 'instant',
    })
    el.classList.remove('arrived')
    void el.offsetWidth
    el.classList.add('arrived')
  }

  // ── the addresses: every place has one ──
  const spots = computed(() => (shown.value ? spotsFor(shown.value) : []))
  const spotAt = computed(() => new Map(spots.value.map((s) => [s.i, s])))
  /** the place being read: the last heading at or above the top of the text */
  const current = ref<FoundingSpot | undefined>()
  /** where a jump went: it stays the place while it is still on screen */
  let pinned: FoundingSpot | undefined
  const isOpen = ref(false)
  const address = (spot?: FoundingSpot) =>
    shown.value
      ? foundingPath(shown.value, spot, {
          signed: asSigned.value,
          marked: showMarks.value,
        })
      : ''
  let ticking = false
  function onBodyScroll() {
    if (ticking) return
    ticking = true
    requestAnimationFrame(() => {
      ticking = false
      const el = body.value
      if (!el) return
      const find = (s: FoundingSpot) =>
        el.querySelector<HTMLElement>(`#${anchor(s.i)}`)
      if (pinned) {
        const p = find(pinned)
        const top = p ? p.offsetTop - el.scrollTop : -1
        if (p && top >= -4 && top < el.clientHeight - 40) {
          current.value = pinned
          return
        }
        pinned = undefined
      }
      let at: FoundingSpot | undefined
      if (el.scrollTop > 24) {
        const y = el.scrollTop + 24
        for (const s of spots.value) {
          const h = find(s)
          if (!h) continue
          if (h.offsetTop > y) break
          at = s
        }
      }
      current.value = at
    })
  }
  /** the page's address follows the open sheet (pages/[...slug].vue) */
  const { here } = useFounding()
  watch(
    () => (isOpen.value ? address(current.value) : null),
    (a) => (here.value = a)
  )

  /**
   * Send a place: a phone opens its share sheet, anything else copies the
   * link and says so.
   */
  const toast = ref('')
  let toastTimer: ReturnType<typeof setTimeout> | undefined
  async function share(spot?: FoundingSpot) {
    const t = shown.value
    if (!t) return
    const url = `${window.location.origin}${address(spot)}`
    const title = foundingTitle(t, spot)
    $track?.('act', `share-${t.id}`)
    if (navigator.share && matchMedia('(pointer: coarse)').matches) {
      try {
        await navigator.share({ title, url })
      } catch {
        // cancelled
      }
      return
    }
    try {
      await navigator.clipboard.writeText(url)
    } catch {
      window.prompt('Copy this link:', url)
      return
    }
    toast.value = `Link copied: ${spot?.label ?? t.name}`
    clearTimeout(toastTimer)
    toastTimer = setTimeout(() => (toast.value = ''), 2200)
  }
  /** a click anywhere else on the sheet shuts the contents */
  function shutMenu(event: MouseEvent) {
    if (!menuOpen.value) return
    const t = event.target as HTMLElement
    if (!t.closest('.contents, .contents-toggle')) menuOpen.value = false
  }

  const pic = (t: FoundingText) => images[t.image]!

  // ── the parchment, full screen ──
  const zoom = ref<HTMLDialogElement | null>(null)
  const zoomed = ref(false)
  function openZoom() {
    if (!shown.value) return
    zoomed.value = true
    zoom.value?.showModal()
    $track?.('act', `zoom-${shown.value.id}`)
  }
  function closeZoom() {
    zoom.value?.close()
  }
  /** anywhere but the picture itself shuts it */
  function closeZoomFromOff(event: MouseEvent) {
    if (!(event.target as HTMLElement).closest('.zoom-pic')) closeZoom()
  }

  // the timeline's cards open the same sheet
  const { request } = useFounding()
  watch(request, (r) => {
    const t = r && foundingTexts.find((f) => f.id === r.id)
    if (t) open(t, r)
  })
</script>

<template>
  <div class="founding">
    <p class="founding-head">Start with our own. Read them whole.</p>
    <ul class="plates">
      <li v-for="t in foundingTexts" :key="t.id">
        <a :href="`/${t.id}`" class="doc-plate" @click.prevent="open(t)">
          <span class="parchment">
            <img
              :src="pic(t).src"
              :width="pic(t).w"
              :height="pic(t).h"
              alt=""
              loading="lazy"
            />
          </span>
          <b>{{ t.name }}</b>
          <span class="year">{{ t.year }}</span>
        </a>
      </li>
    </ul>
    <p class="founding-note">The full texts, in the original spelling.</p>

    <dialog
      ref="sheet"
      class="sheet"
      :aria-labelledby="titleId"
      @click="closeFromBackdrop"
      @cancel="onCancel"
      @close="onClosed"
    >
      <article v-if="shown" class="sheet-card" @click="shutMenu">
        <button
          type="button"
          class="sheet-close"
          aria-label="Close"
          @click="close"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6 18 18M18 6 6 18" />
          </svg>
        </button>
        <header class="sheet-top">
          <button
            type="button"
            class="sheet-pic"
            :aria-label="`See the parchment of ${shown.name} full screen`"
            @click="openZoom"
          >
            <img
              :src="pic(shown).src"
              :width="pic(shown).w"
              :height="pic(shown).h"
              alt=""
            />
            <span class="sheet-pic-badge" aria-hidden="true">
              <svg viewBox="0 0 16 16">
                <path
                  d="M9.5 2.5h4v4M13.5 2.5 9 7M6.5 13.5h-4v-4M2.5 13.5 7 9"
                />
              </svg>
            </span>
          </button>
          <div>
            <h3 :id="titleId">{{ shown.name }}</h3>
            <p class="sheet-date">{{ date }}</p>
          </div>
          <button
            type="button"
            class="share"
            :aria-label="`Share a link to ${current?.label ?? shown.name}`"
            :title="`Share a link to ${current?.label ?? shown.name}`"
            @click="share(current)"
          >
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M8 10.5V2M4.8 5 8 1.8 11.2 5" />
              <path d="M5 7.5H3.5v6.5h9V7.5H11" />
            </svg>
            <span>Share</span>
          </button>
        </header>
        <p class="toast" role="status" aria-live="polite">
          <span v-if="toast">{{ toast }}</span>
        </p>

        <div v-if="contents || shown.amended" class="sheet-tools">
          <button
            v-if="contents"
            type="button"
            class="contents-toggle"
            :aria-expanded="menuOpen"
            :aria-controls="menuId"
            :aria-label="
              current ? `Contents: now at ${current.label}` : 'Contents'
            "
            @click="menuOpen = !menuOpen"
          >
            <!-- where the reader is, once past the top -->
            <span class="long">{{ current?.label ?? 'Contents' }}</span><span
              class="short"
              >{{ current?.short ?? 'Contents' }}</span
            >
            <svg viewBox="0 0 12 12" aria-hidden="true">
              <path d="M2.5 4.5 6 8l3.5-3.5" />
            </svg>
          </button>
          <div v-if="shown.amended" class="tools-right">
            <button
              v-if="!asSigned"
              type="button"
              role="switch"
              class="marks-switch"
              :aria-checked="marked"
              @click="toggleMarks"
            >
              <span class="track" aria-hidden="true"
                ><span class="knob"
              /></span>
              <span class="long">Show changes</span
              ><span class="short">Changes</span>
            </button>
            <div class="views" role="group" aria-label="Read it">
              <button
                type="button"
                :aria-pressed="!asSigned"
                @click="setView('today')"
              >
                <span class="long">As it stands today</span
                ><span class="short">Today</span>
              </button>
              <button
                type="button"
                :aria-pressed="asSigned"
                @click="setView('signed')"
              >
                <span class="long">As signed in 1787</span
                ><span class="short">As signed</span>
              </button>
            </div>
          </div>

          <nav
            v-if="contents"
            v-show="menuOpen"
            :id="menuId"
            class="contents"
            aria-label="Contents"
          >
            <ul class="contents-top">
              <li v-for="e in contents.top" :key="e.i">
                <a :href="address(spotAt.get(e.i))" @click.prevent="go(e.i)">
                  <b>{{ e.label }}</b>
                  <span v-if="e.subject">{{ e.subject }}</span>
                </a>
                <span v-if="e.sections.length" class="contents-sections">
                  <a
                    v-for="s in e.sections"
                    :key="s.i"
                    :href="address(spotAt.get(s.i))"
                    :aria-label="`${e.label}, Section ${s.n}`"
                    @click.prevent="go(s.i)"
                    >{{ s.n }}</a
                  >
                </span>
              </li>
            </ul>
            <template v-if="contents.amendments.length">
              <p class="contents-part">The Amendments</p>
              <ul class="contents-amendments">
                <li v-for="e in contents.amendments" :key="e.i">
                  <a :href="address(spotAt.get(e.i))" @click.prevent="go(e.i)">
                    <b>{{ e.label }}</b>
                    <span>{{ e.subject }}</span>
                  </a>
                </li>
              </ul>
            </template>
          </nav>
        </div>

        <div ref="body" class="sheet-body" @scroll.passive="onBodyScroll">
          <p v-if="shown.amended" class="view-note">
            <template v-if="asSigned">
              The text as signed on September 17, 1787, before any amendment.
            </template>
            <template v-else-if="showMarks">
              <del>Struck through</del>: the words an amendment cut.
              <ins>In blue</ins>: the words it put in, its own. Each change is
              at a passage the National Archives marks as amended.
            </template>
            <template v-else>
              As it stands today: the amendments' changes set in place, in their
              own words, and all 27 of them after the signers. Show changes to
              see what changed.
            </template>
          </p>
          <template v-for="(b, i) in blocks" :key="`${view}-${i}`">
            <template v-if="'h' in b">
              <h4
                v-if="!headingGone(i)"
                :id="anchor(i)"
                :class="{
                  sub: b.h.startsWith('Section'),
                  cut: repealed.has(i),
                }"
              >
                {{ b.h
                }}<a
                  v-if="spotAt.get(i)"
                  class="spot-link"
                  :href="address(spotAt.get(i))"
                  :aria-label="`Share a link to ${spotAt.get(i)!.label}`"
                  :title="`Share a link to ${spotAt.get(i)!.label}`"
                  @click.prevent="share(spotAt.get(i))"
                  ><svg viewBox="0 0 16 16" aria-hidden="true">
                    <path
                      d="M6.6 9.4a2.6 2.6 0 0 0 3.7 0l2.4-2.4a2.6 2.6 0 0 0-3.7-3.7l-.9.9M9.4 6.6a2.6 2.6 0 0 0-3.7 0L3.3 9a2.6 2.6 0 0 0 3.7 3.7l.9-.9"
                    /></svg
                ></a>
              </h4>
            </template>
            <template v-else-if="'p' in b">
              <p
                v-if="paragraphs.get(i)?.length"
                :id="anchor(i)"
                :class="{ lead: b.lead }"
              >
                <template v-for="(seg, k) in paragraphs.get(i)" :key="k">
                  <del v-if="seg.kind === 'cut'">{{ seg.text }}</del>
                  <ins v-else-if="seg.kind === 'added'">{{ seg.text }}</ins>
                  <a
                    v-else-if="seg.kind === 'link'"
                    class="changed-by"
                    :href="address(spotAt.get(amendmentAt.get(seg.by!) ?? -1))"
                    @click.prevent="go(amendmentAt.get(seg.by!))"
                    >{{ seg.text }}</a
                  >
                  <template v-else>{{ seg.text }}</template>
                </template>
              </p>
            </template>
            <h4 v-else-if="'part' in b" :id="anchor(i)" class="part">
              {{ b.part
              }}<a
                v-if="spotAt.get(i)"
                class="spot-link"
                :href="address(spotAt.get(i))"
                :aria-label="`Share a link to ${b.part}`"
                :title="`Share a link to ${b.part}`"
                @click.prevent="share(spotAt.get(i))"
                ><svg viewBox="0 0 16 16" aria-hidden="true">
                  <path
                    d="M6.6 9.4a2.6 2.6 0 0 0 3.7 0l2.4-2.4a2.6 2.6 0 0 0-3.7-3.7l-.9.9M9.4 6.6a2.6 2.6 0 0 0-3.7 0L3.3 9a2.6 2.6 0 0 0 3.7 3.7l.9-.9"
                  /></svg
              ></a>
            </h4>
            <p v-else-if="'note' in b" class="note">{{ b.note }}</p>
            <div v-else :id="anchor(i)" class="signers">
              <p v-if="b.lead" class="signer-lead">
                <span v-for="n in b.lead" :key="n">{{ n }}</span>
              </p>
              <dl>
                <div v-for="s in b.signers" :key="s.state">
                  <dt>{{ s.state }}</dt>
                  <dd>{{ s.names.join(', ') }}</dd>
                </div>
              </dl>
            </div>
          </template>

          <p class="sheet-note">
            {{ shown.note }}
            <a :href="shown.archives" target="_blank" rel="noopener"
              >The same text at the National Archives</a
            >
          </p>
        </div>
      </article>
    </dialog>

    <!-- the parchment, full screen, over the sheet -->
    <dialog
      ref="zoom"
      class="zoom"
      :aria-label="shown ? `${shown.name}, the parchment` : undefined"
      @click="closeZoomFromOff"
      @close="zoomed = false"
    >
      <template v-if="shown && zoomed">
        <button
          type="button"
          class="zoom-close"
          aria-label="Close the picture"
          @click="closeZoom"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6 18 18M18 6 6 18" />
          </svg>
        </button>
        <figure>
          <img
            class="zoom-pic"
            :src="(pic(shown).full ?? pic(shown)).src"
            :width="(pic(shown).full ?? pic(shown)).w"
            :height="(pic(shown).full ?? pic(shown)).h"
            :style="{ backgroundImage: `url(${pic(shown).src})` }"
            :alt="`${shown.name}: the parchment`"
          />
          <figcaption>
            {{ shown.name }}, {{ shown.year }}
            <span>{{ pic(shown).artist }}</span>
          </figcaption>
        </figure>
      </template>
    </dialog>
  </div>
</template>

<style scoped>
  /* ═════════ the three plates ═════════ */
  .founding {
    margin: 0 0 2.4rem;
    text-align: center;
  }
  .founding-head {
    margin: 0 0 0.9rem;
    font-family: var(--font-ui);
    font-size: clamp(0.78rem, 1.15vw, 0.9rem);
    font-weight: 600;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--gold);
  }
  .plates {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.9rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .doc-plate {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.3rem;
    width: 100%;
    height: 100%;
    padding: 0.7rem 0.6rem 0.8rem;
    border: 1px solid rgba(212, 161, 58, 0.4);
    border-radius: 8px;
    background: rgba(212, 161, 58, 0.07);
    box-sizing: border-box;
    color: inherit;
    font: inherit;
    text-decoration: none;
    cursor: pointer;
    transition:
      background 0.2s ease,
      border-color 0.2s ease;
  }
  .doc-plate:hover,
  .doc-plate:focus-visible {
    border-color: var(--gold);
    background: rgba(212, 161, 58, 0.15);
    outline: none;
  }
  /* the parchment, cropped to its head, tipping up a little on hover */
  .parchment {
    display: block;
    width: 100%;
    aspect-ratio: 4 / 3;
    margin-bottom: 0.35rem;
    overflow: hidden;
    border-radius: 3px;
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.45);
  }
  .parchment img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top;
    transition: transform 0.4s ease;
  }
  .doc-plate:hover .parchment img,
  .doc-plate:focus-visible .parchment img {
    transform: scale(1.05);
  }
  .doc-plate b {
    font-family: var(--font-headline);
    font-size: 1.05rem;
    font-weight: 600;
    line-height: 1.15;
    color: var(--cream);
    text-wrap: balance;
  }
  .doc-plate .year {
    font-family: var(--font-ui);
    font-size: 0.8rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    color: var(--gold);
  }
  .founding-note {
    margin: 0.7rem 0 0;
    font-family: var(--font-ui);
    font-size: 0.8rem;
    letter-spacing: 0.04em;
    color: #9e9c95;
  }

  /* ═════════ the sheet ═════════ */
  .sheet {
    width: min(94vw, 44rem);
    max-height: 92vh;
    margin: auto;
    padding: 0;
    overflow: visible;
    border: 0;
    background: transparent;
    color: #1c160b;
  }
  .sheet::backdrop {
    background: radial-gradient(
      circle at 50% 50%,
      rgba(40, 30, 12, 0.6),
      rgba(4, 3, 3, 0.88) 70%
    );
    backdrop-filter: blur(4px);
  }
  .sheet[open] .sheet-card {
    animation: sheet-in 0.25s ease-out;
  }
  .sheet-card {
    position: relative;
    display: flex;
    flex-direction: column;
    max-height: 92vh;
    border: 1px solid rgba(120, 90, 40, 0.5);
    border-radius: 10px;
    background: linear-gradient(172deg, #f9f3e2 0%, #efe4c8 100%);
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
    overflow: hidden;
  }
  .sheet-top {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 1.1rem 3.2rem 0.9rem 1.3rem;
    border-bottom: 1px solid rgba(120, 90, 40, 0.3);
    text-align: left;
  }
  /* the parchment's picture: opens full screen */
  .sheet-pic {
    position: relative;
    flex: none;
    width: 3.6rem;
    padding: 0;
    border: 0;
    border-radius: 2px;
    background: none;
    box-shadow: 0 3px 8px rgba(60, 40, 10, 0.35);
    cursor: zoom-in;
    transition:
      transform 0.2s ease,
      box-shadow 0.2s ease;
  }
  .sheet-pic img {
    display: block;
    width: 100%;
    height: auto;
    border-radius: 2px;
  }
  .sheet-pic:hover,
  .sheet-pic:focus-visible {
    transform: translateY(-2px) rotate(-1.5deg);
    box-shadow: 0 8px 16px rgba(60, 40, 10, 0.4);
    outline: none;
  }
  .sheet-pic:focus-visible {
    outline: 2px solid rgba(31, 58, 107, 0.6);
    outline-offset: 3px;
  }
  /* a small sign that it opens */
  .sheet-pic-badge {
    position: absolute;
    right: -0.45rem;
    bottom: -0.45rem;
    display: grid;
    place-items: center;
    width: 1.35rem;
    height: 1.35rem;
    border: 1px solid rgba(31, 58, 107, 0.35);
    border-radius: 50%;
    background: #fbf7ea;
    color: #1f3a6b;
    box-shadow: 0 2px 5px rgba(60, 40, 10, 0.3);
  }
  .sheet-pic-badge svg {
    width: 0.7rem;
    height: 0.7rem;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.7;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  /* Share: the place being read, from the top of the sheet */
  .share {
    display: inline-flex;
    flex: none;
    align-items: center;
    gap: 0.4rem;
    margin-left: auto;
    padding: 0.4rem 0.85rem;
    border: 1px solid rgba(31, 58, 107, 0.35);
    border-radius: 999px;
    background: #fbf7ea;
    color: #1f3a6b;
    font-family: var(--font-ui);
    font-size: 0.8rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    cursor: pointer;
    transition:
      background 0.2s ease,
      color 0.2s ease;
  }
  .share svg {
    width: 0.85rem;
    height: 0.85rem;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.6;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .share:hover,
  .share:focus-visible {
    background: #1f3a6b;
    color: #f9f3e2;
    outline: none;
  }
  /* "Link copied", for a moment, at the foot of the sheet */
  .toast {
    position: absolute;
    bottom: 1rem;
    left: 50%;
    z-index: 4;
    margin: 0;
    transform: translateX(-50%);
    pointer-events: none;
  }
  .toast span {
    display: block;
    max-width: min(80vw, 30rem);
    padding: 0.5rem 1rem;
    border-radius: 999px;
    background: #1f3a6b;
    box-shadow: 0 8px 22px rgba(20, 15, 5, 0.35);
    color: #f9f3e2;
    font-family: var(--font-ui);
    font-size: 0.82rem;
    font-weight: 600;
    letter-spacing: 0.03em;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    animation: toast-in 0.2s ease-out;
  }
  @keyframes toast-in {
    from {
      opacity: 0;
      transform: translateY(6px);
    }
  }
  /* each heading's own link: shown on a hover, always on a touch screen */
  .spot-link {
    display: inline-grid;
    place-items: center;
    width: 1.6em;
    height: 1.6em;
    margin: -0.3em 0 -0.3em 0.25em;
    border-radius: 50%;
    color: rgba(31, 58, 107, 0.6);
    vertical-align: middle;
    opacity: 0;
    transition:
      opacity 0.2s ease,
      background 0.2s ease;
  }
  .spot-link svg {
    width: 0.8em;
    height: 0.8em;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.6;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .sheet-body h4:hover .spot-link,
  .spot-link:focus-visible {
    opacity: 1;
  }
  .spot-link:hover,
  .spot-link:focus-visible {
    background: rgba(31, 58, 107, 0.1);
    color: #1f3a6b;
    outline: none;
  }
  @media (hover: none) {
    .spot-link {
      opacity: 0.55;
    }
  }

  /* ═════════ the parchment, full screen ═════════ */
  .zoom {
    width: 100vw;
    max-width: none;
    height: 100vh;
    height: 100dvh;
    max-height: none;
    margin: 0;
    padding: 0;
    border: 0;
    background: transparent;
    overflow: hidden;
  }
  .zoom::backdrop {
    background: rgba(4, 3, 2, 0.93);
    backdrop-filter: blur(6px);
  }
  .zoom[open] figure {
    animation: zoom-in 0.25s ease-out;
  }
  .zoom figure {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.7rem;
    height: 100%;
    margin: 0;
    padding: 3.6rem 1rem 1rem;
    box-sizing: border-box;
  }
  .zoom-pic {
    display: block;
    width: auto;
    max-width: 100%;
    height: auto;
    max-height: calc(100% - 2.6rem);
    min-height: 0;
    object-fit: contain;
    /* the small copy shows at once, under the large one as it loads */
    background-size: cover;
    border-radius: 2px;
    box-shadow: 0 1.5rem 5rem rgba(0, 0, 0, 0.75);
    cursor: default;
  }
  .zoom figcaption {
    font-family: var(--font-ui);
    font-size: 0.85rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-align: center;
    color: var(--cream);
  }
  .zoom figcaption span {
    display: block;
    margin-top: 0.15rem;
    font-size: 0.76rem;
    font-weight: 400;
    letter-spacing: 0.02em;
    color: #9e9c95;
  }
  .zoom-close {
    position: fixed;
    top: max(0.8rem, env(safe-area-inset-top));
    right: max(0.8rem, env(safe-area-inset-right));
    z-index: 1;
    display: grid;
    place-items: center;
    width: 2.75rem;
    height: 2.75rem;
    padding: 0;
    border: 1px solid rgba(255, 255, 255, 0.36);
    border-radius: 50%;
    background: #171514;
    color: var(--cream);
    cursor: pointer;
    box-shadow: 0 0.5rem 1.5rem rgba(0, 0, 0, 0.55);
    transition:
      background 0.2s ease,
      border-color 0.2s ease;
  }
  .zoom-close svg {
    width: 1.2rem;
    height: 1.2rem;
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
  }
  .zoom-close:hover,
  .zoom-close:focus-visible {
    border-color: rgba(212, 161, 58, 0.8);
    background: #2a241c;
    outline: none;
  }
  @keyframes zoom-in {
    from {
      opacity: 0;
      transform: scale(0.97);
    }
  }
  .sheet-top h3 {
    margin: 0;
    font-family: 'IM Fell English', 'Palatino', Georgia, serif;
    font-size: clamp(1.35rem, 3.4vw, 1.8rem);
    font-weight: 400;
    line-height: 1.1;
    color: #1f3a6b;
  }
  .sheet-date {
    margin: 0.25rem 0 0;
    font-family: var(--font-ui);
    font-size: 0.8rem;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #6b5a35;
  }
  .sheet-body {
    /* the contents measure where a heading is from here */
    position: relative;
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: 1.1rem clamp(1.2rem, 4vw, 2.2rem) 1.6rem;
    text-align: left;
  }

  /* ═════════ the contents, and the two readings ═════════ */
  .sheet-tools {
    position: relative;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.55rem 0.8rem;
    padding: 0.6rem 1.3rem;
    border-bottom: 1px solid rgba(120, 90, 40, 0.3);
    background: rgba(120, 90, 40, 0.06);
  }
  .contents-toggle,
  .views button {
    padding: 0.4rem 0.85rem;
    border: 0;
    background: transparent;
    color: #1f3a6b;
    font-family: var(--font-ui);
    font-size: 0.8rem;
    font-weight: 600;
    letter-spacing: 0.04em;
    cursor: pointer;
    transition:
      background 0.2s ease,
      color 0.2s ease;
  }
  .contents-toggle {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    border: 1px solid rgba(31, 58, 107, 0.35);
    border-radius: 999px;
    background: #fbf7ea;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }
  .contents-toggle svg {
    width: 0.7rem;
    height: 0.7rem;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.8;
    stroke-linecap: round;
    stroke-linejoin: round;
    transition: transform 0.2s ease;
  }
  .contents-toggle .short {
    display: none;
  }
  .contents-toggle[aria-expanded='true'] svg {
    transform: rotate(180deg);
  }
  .contents-toggle:hover,
  .contents-toggle:focus-visible,
  .contents-toggle[aria-expanded='true'] {
    background: #1f3a6b;
    color: #f9f3e2;
    outline: none;
  }
  .tools-right {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: flex-end;
    gap: 0.55rem 1rem;
    margin-left: auto;
  }
  /* Show changes: a small switch, off by default */
  .marks-switch {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.3rem 0.2rem;
    border: 0;
    background: transparent;
    color: #1f3a6b;
    font-family: var(--font-ui);
    font-size: 0.8rem;
    font-weight: 600;
    letter-spacing: 0.04em;
    cursor: pointer;
  }
  .marks-switch .track {
    position: relative;
    width: 2.1rem;
    height: 1.2rem;
    border: 1px solid rgba(31, 58, 107, 0.45);
    border-radius: 999px;
    background: #fbf7ea;
    transition: background 0.2s ease;
  }
  .marks-switch .knob {
    position: absolute;
    top: 50%;
    left: 0.15rem;
    width: 0.8rem;
    height: 0.8rem;
    border-radius: 50%;
    background: rgba(31, 58, 107, 0.6);
    transform: translateY(-50%);
    transition:
      left 0.2s ease,
      background 0.2s ease;
  }
  .marks-switch[aria-checked='true'] .track {
    background: #1f3a6b;
  }
  .marks-switch[aria-checked='true'] .knob {
    left: calc(100% - 0.95rem);
    background: #f9f3e2;
  }
  .marks-switch:focus-visible {
    outline: 2px solid rgba(31, 58, 107, 0.5);
    outline-offset: 2px;
    border-radius: 4px;
  }
  .marks-switch .short {
    display: none;
  }
  .views {
    display: inline-flex;
    border: 1px solid rgba(31, 58, 107, 0.35);
    border-radius: 999px;
    overflow: hidden;
  }
  .views button + button {
    border-left: 1px solid rgba(31, 58, 107, 0.35);
  }
  .views button:hover,
  .views button:focus-visible {
    background: rgba(31, 58, 107, 0.1);
    outline: none;
  }
  .views .short {
    display: none;
  }
  .views button[aria-pressed='true'] {
    background: #1f3a6b;
    color: #f9f3e2;
  }

  /* the menu drops over the text, under the bar */
  .contents {
    position: absolute;
    top: 100%;
    left: 0.8rem;
    right: 0.8rem;
    z-index: 3;
    max-height: min(62vh, 34rem);
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: 0.7rem 1.1rem 1rem;
    border: 1px solid rgba(120, 90, 40, 0.4);
    border-top: 0;
    border-radius: 0 0 10px 10px;
    background: #fbf6e6;
    box-shadow: 0 18px 40px rgba(40, 25, 5, 0.35);
    text-align: left;
  }
  .contents ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .contents a {
    color: #1f3a6b;
    text-decoration: none;
  }
  .contents-top li {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.3rem 0.8rem;
    padding: 0.32rem 0;
    border-bottom: 1px dotted rgba(120, 90, 40, 0.3);
  }
  .contents-top li > a b {
    font-family: 'IM Fell English', 'Palatino', Georgia, serif;
    font-size: 1.08rem;
    font-weight: 400;
  }
  .contents-top li > a span {
    margin-left: 0.5rem;
    font-family: var(--font-ui);
    font-size: 0.78rem;
    color: #6b5a35;
  }
  .contents-top li > a:hover b,
  .contents-top li > a:focus-visible b {
    text-decoration: underline;
    text-underline-offset: 0.15em;
  }
  /* each article's sections, numbered, to the right or under it */
  .contents-sections {
    display: flex;
    flex-wrap: wrap;
    gap: 0.25rem;
    margin-left: auto;
  }
  .contents-sections a {
    display: inline-grid;
    place-items: center;
    min-width: 1.8rem;
    height: 1.8rem;
    border: 1px solid rgba(31, 58, 107, 0.3);
    border-radius: 4px;
    font-family: var(--font-ui);
    font-size: 0.78rem;
    font-weight: 600;
  }
  .contents-sections a:hover,
  .contents-sections a:focus-visible {
    background: #1f3a6b;
    color: #f9f3e2;
    outline: none;
  }
  .contents-part {
    margin: 1rem 0 0.35rem;
    font-family: var(--font-ui);
    font-size: 0.74rem;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #6b5a35;
  }
  .contents-amendments {
    columns: 2 16rem;
    column-gap: 1.6rem;
  }
  .contents-amendments li {
    break-inside: avoid;
  }
  .contents-amendments a {
    display: flex;
    align-items: baseline;
    gap: 0.6rem;
    padding: 0.26rem 0;
  }
  .contents-amendments b {
    flex: none;
    min-width: 2.7rem;
    font-family: var(--font-ui);
    font-size: 0.8rem;
    font-weight: 700;
  }
  .contents-amendments span {
    font-family: var(--font-body);
    font-size: 0.92rem;
    line-height: 1.35;
    color: #2a2112;
  }
  .contents-amendments a:hover span,
  .contents-amendments a:focus-visible span {
    color: #1f3a6b;
    text-decoration: underline;
    text-underline-offset: 0.15em;
  }

  /* what the reading shows, above the text */
  .sheet-body p.view-note {
    margin-bottom: 1.1em;
    padding: 0.55em 0.85em;
    border-radius: 6px;
    background: rgba(120, 90, 40, 0.09);
    font-family: var(--font-ui);
    font-size: 0.82rem;
    line-height: 1.45;
    color: #6b5a35;
  }
  /* the words an amendment put in, with the changes shown: in blue */
  .sheet-body ins {
    color: #1f3a6b;
    text-decoration: none;
  }
  /* the words an amendment cut, with the changes shown: struck */
  .sheet-body del,
  .sheet-body h4.cut {
    color: rgba(42, 33, 18, 0.5);
    text-decoration-line: line-through;
    text-decoration-color: rgba(150, 45, 30, 0.65);
    text-decoration-thickness: 1px;
  }
  .changed-by {
    display: inline-block;
    margin-left: 0.45em;
    padding: 0.02em 0.6em;
    border: 1px solid rgba(31, 58, 107, 0.45);
    border-radius: 999px;
    font-family: var(--font-ui);
    font-size: 0.68rem;
    font-weight: 700;
    letter-spacing: 0.05em;
    line-height: 1.6;
    text-transform: uppercase;
    text-decoration: none;
    white-space: nowrap;
    vertical-align: 0.12em;
    color: #1f3a6b;
    transition:
      background 0.2s ease,
      color 0.2s ease;
  }
  .changed-by:hover,
  .changed-by:focus-visible {
    background: #1f3a6b;
    color: #fbf6e6;
    outline: none;
  }
  /* where a jump lands, lit for a moment */
  .arrived {
    border-radius: 4px;
    animation: arrived 1.8s ease-out;
  }
  @keyframes arrived {
    from {
      background: rgba(212, 161, 58, 0.5);
    }
    to {
      background: transparent;
    }
  }
  .sheet-body h4 {
    margin: 1.4em 0 0.4em;
    font-family: 'IM Fell English', 'Palatino', Georgia, serif;
    font-size: 1.2rem;
    font-weight: 400;
    line-height: 1.2;
    color: #1f3a6b;
  }
  .sheet-body h4:first-child {
    margin-top: 0.2em;
  }
  /* a section sits under its article or amendment */
  .sheet-body h4.sub {
    margin-top: 0.9em;
    font-size: 1.02rem;
    color: #3b4f73;
  }
  /* the Amendments: a part of their own, after the signers */
  .sheet-body h4.part {
    margin-top: 2em;
    padding-top: 1em;
    border-top: 1px solid rgba(120, 90, 40, 0.3);
    font-size: 1.5rem;
  }
  .sheet-body p.note {
    margin-bottom: 0.5em;
    font-family: var(--font-ui);
    font-size: 0.82rem;
    font-weight: 600;
    letter-spacing: 0.02em;
    line-height: 1.4;
    color: #6b5a35;
  }
  .sheet-body p {
    margin: 0 0 0.85em;
    font-family: var(--font-body);
    font-size: 1rem;
    line-height: 1.65;
    color: #2a2112;
    white-space: pre-line;
  }
  .sheet-body p.lead {
    font-size: 1.12rem;
  }
  .signers {
    margin: 1.6em 0 0.4em;
    padding-top: 1em;
    border-top: 1px solid rgba(120, 90, 40, 0.3);
  }
  .signer-lead {
    display: flex;
    flex-direction: column;
    margin-bottom: 0.9em !important;
  }
  .signer-lead span:first-child {
    font-family: 'IM Fell English', 'Palatino', Georgia, serif;
    font-size: 1.15rem;
    color: #1f3a6b;
  }
  .signers dl {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(13rem, 1fr));
    gap: 0.7rem 1.4rem;
    margin: 0;
  }
  .signers dt {
    font-family: var(--font-ui);
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #6b5a35;
  }
  .signers dd {
    margin: 0.1rem 0 0;
    font-family: var(--font-body);
    font-size: 0.95rem;
    line-height: 1.45;
    color: #2a2112;
  }
  .sheet-note {
    margin-top: 1.6em !important;
    padding-top: 0.9em;
    border-top: 1px solid rgba(120, 90, 40, 0.3);
    font-size: 0.85rem !important;
    color: #6b5a35 !important;
  }
  .sheet-note a {
    display: block;
    margin-top: 0.3em;
    color: #1f3a6b;
  }
  .sheet-close {
    position: absolute;
    top: 0.5rem;
    right: 0.5rem;
    z-index: 1;
    width: 2.6rem;
    height: 2.6rem;
    display: grid;
    place-items: center;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: transparent;
    color: rgba(31, 58, 107, 0.6);
    cursor: pointer;
    transition: color 0.2s ease;
  }
  .sheet-close svg {
    width: 1.2rem;
    height: 1.2rem;
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
  }
  .sheet-close:hover,
  .sheet-close:focus-visible {
    color: #1f3a6b;
    outline: none;
  }

  @keyframes sheet-in {
    from {
      opacity: 0;
      transform: translateY(8px) scale(0.98);
    }
  }

  @media (max-width: 560px) {
    .plates {
      grid-template-columns: 1fr;
    }
    .sheet-top {
      gap: 0.8rem;
      padding: 0.9rem 3rem 0.8rem 1rem;
    }
    .sheet-pic {
      width: 2.6rem;
    }
    /* Share, as its arrow alone, tucked under the X */
    .share {
      position: absolute;
      top: 3rem;
      right: 0.7rem;
      width: 2.2rem;
      height: 2.2rem;
      padding: 0;
      justify-content: center;
    }
    .share span {
      display: none;
    }
    .share svg {
      width: 1rem;
      height: 1rem;
    }
    .sheet-tools {
      gap: 0.55rem 0.5rem;
      padding: 0.55rem 1rem;
    }
    /* room for the place on the Contents button and the readings beside it */
    .contents-toggle {
      padding: 0.4rem 0.7rem;
      letter-spacing: 0.05em;
    }
    .views .long,
    .contents-toggle .long {
      display: none;
    }
    .contents-toggle .short {
      display: inline;
    }
    .views .short {
      display: inline;
    }
    /* Contents and the two readings on a line, the switch under them */
    .tools-right {
      display: contents;
    }
    .views {
      margin-left: auto;
    }
    .marks-switch {
      order: 1;
      flex-basis: 100%;
      padding: 0.1rem 0.2rem;
    }
    .contents {
      left: 0.5rem;
      right: 0.5rem;
      padding: 0.5rem 0.9rem 0.9rem;
    }
    /* the section numbers on a line of their own, from the left */
    .contents-sections {
      flex-basis: 100%;
      margin-left: 0;
    }
    .parchment {
      aspect-ratio: 16 / 7;
    }
  }
</style>
