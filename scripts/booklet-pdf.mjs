// Print the picture book "Which Way Is Up?" to a press-ready PDF:
// booklet/Which Way Is Up (print).pdf
//
// The book is the /booklet page of the dev site (app/pages/booklet.vue), its
// words read from text-files/Which-Way-Is-Up.txt. Each page prints 8.75in
// square: the 8.5in trim plus 0.125in of bleed on every side.
//
//   pnpm dev                        (in another terminal)
//   node scripts/booklet-pdf.mjs    [http://localhost:3000]
//
// Needs Playwright with Chromium, from this project or installed globally
// (npm i -g playwright && npx playwright install chromium).
import { execSync } from 'node:child_process'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

function playwright() {
  for (const from of [
    import.meta.url,
    execSync('npm root -g').toString().trim() + '/',
  ]) {
    try {
      return createRequire(from)('playwright')
    } catch {}
  }
  throw new Error(
    'Playwright not found: npm i -g playwright && npx playwright install chromium'
  )
}

const base = process.argv[2] ?? 'http://localhost:3000'
const out = fileURLToPath(
  new URL('../booklet/Which Way Is Up (print).pdf', import.meta.url)
)

const { chromium } = playwright()
const browser = await chromium.launch()
// 2.5 device pixels to the CSS pixel: the grounds come out at 240 dpi
const page = await browser.newPage({
  viewport: { width: 1000, height: 1000 },
  deviceScaleFactor: 2.5,
})
await page.goto(`${base}/booklet`, { waitUntil: 'load', timeout: 90000 })
// every picture decoded and every font in, before the page is printed
await page.evaluate(async () => {
  await document.fonts.ready
  await Promise.all(
    [...document.images].map((im) => im.decode().catch(() => {}))
  )
})
await page.waitForSelector('.pg')
const pages = await page.locator('.pg').count()

// The grounds (era gradients, noise textures, the blueprint's glow) are CSS
// that Chrome writes into the PDF as shadings and soft masks, which Affinity
// and some print RIPs get wrong: parchment comes out black or pink. So each
// page's ground is photographed alone and laid back in as one picture, while
// the words, figures and photographs stay as they are (editable on import).
//
// The shadows go into the ground too. Chrome writes a blurred shadow as a
// picture behind a soft mask, and macOS Preview paints the mask's whole box
// instead: grey rectangles behind every card, plate, dot and year. So for the
// photograph each shadowed box shows its shadow and nothing else, each
// shadowed figure a dark blurred silhouette where its shadow falls, and the
// printed page then carries no shadows of its own.
await page.addStyleTag({
  // (and the dev server's own toolbar, which floats over everything)
  content: `.ground-only .pg > :not(.texture):not(.blueprint) { visibility: hidden !important }
    .ground-only [data-shadow='box'] *,
    .ground-only [data-shadow='box']::before,
    .ground-only [data-shadow='box']::after { visibility: hidden !important }
    .ground-only [data-shadow='drop'] * { visibility: visible !important }
    body > :not(#__nuxt), #nuxt-devtools-container, nuxt-devtools-frame { display: none !important }`,
})
const shadowed = await page.evaluate(() => {
  const DROP =
    /drop-shadow\(rgba?\(([^)]*)\) (-?[\d.]+)px (-?[\d.]+)px ([\d.]+)px\)/
  const set = (el, props) => {
    for (const [k, v] of Object.entries(props))
      el.style.setProperty(k, v, 'important')
  }
  let n = 0
  for (const el of document.querySelectorAll('.pg *')) {
    const cs = getComputedStyle(el)
    const box = cs.boxShadow !== 'none'
    const drop = cs.filter.match(DROP)
    if (!box && !drop) continue
    if (box && drop) throw new Error(`both shadows on ${el.className}`)
    n++
    el.dataset.style = el.getAttribute('style') ?? ''
    if (box) {
      if (/inset/.test(cs.boxShadow))
        throw new Error(
          `an inset shadow on ${el.className} cannot be photographed`
        )
      el.dataset.shadow = 'box'
      // the shadow is drawn only outside the box, whatever the box holds
      set(el, {
        visibility: 'visible',
        background: 'transparent',
        'border-color': 'transparent',
        'outline-color': 'transparent',
        color: 'transparent',
      })
      continue
    }
    const [r, g, b, a = '1'] = drop[1].split(',').map((s) => s.trim())
    if (+r || +g || +b)
      throw new Error(`a coloured drop shadow on ${el.className}`)
    el.dataset.shadow = 'drop'
    el.dataset.filter = cs.filter.replace(drop[0], '').trim() || 'none'
    // the figure itself, black, blurred and faded, moved to where its shadow
    // falls (drop-shadow's blur radius is twice blur()'s deviation)
    set(el, {
      visibility: 'visible',
      filter: `brightness(0) blur(${drop[4] / 2}px) opacity(${a})`,
      transform: `${cs.transform === 'none' ? '' : cs.transform} translate(${drop[2]}px, ${drop[3]}px)`,
    })
  }
  document.querySelector('.booklet').classList.add('ground-only')
  return n
})
const grounds = []
for (let i = 0; i < pages; i++) {
  const shot = await page
    .locator('.pg')
    .nth(i)
    .screenshot({ type: 'jpeg', quality: 90, animations: 'disabled' })
  grounds.push(`data:image/jpeg;base64,${shot.toString('base64')}`)
}
await page.evaluate((grounds) => {
  document.querySelector('.booklet').classList.remove('ground-only')
  // the shadows are in the ground now: none on the printed page
  document.querySelectorAll('[data-shadow]').forEach((el) => {
    el.setAttribute('style', el.dataset.style)
    if (el.dataset.shadow === 'box')
      el.style.setProperty('box-shadow', 'none', 'important')
    else el.style.setProperty('filter', el.dataset.filter, 'important')
  })
  document.querySelectorAll('.pg').forEach((pg, i) => {
    pg.querySelectorAll(':scope > .texture, :scope > .blueprint').forEach(
      (el) => el.remove()
    )
    pg.style.background = `url(${grounds[i]}) center / 100% 100% no-repeat`
  })
}, grounds)
await page.evaluate(() =>
  Promise.all(
    [...document.querySelectorAll('.pg')].map(
      (pg) =>
        new Promise((done) => {
          const im = new Image()
          im.onload = im.onerror = done
          im.src = pg.style.backgroundImage.slice(5, -2)
        })
    )
  )
)
await page.emulateMedia({ media: 'print' })
await page.pdf({
  path: out,
  preferCSSPageSize: true,
  printBackground: true,
})
await browser.close()
console.log(`${pages} pages, ${shadowed} shadows in the grounds → ${out}`)
