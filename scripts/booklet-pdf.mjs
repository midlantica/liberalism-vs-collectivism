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
await page.addStyleTag({
  // (and the dev server's own toolbar, which floats over everything)
  content: `.ground-only .pg > :not(.texture):not(.blueprint) { visibility: hidden !important }
    body > :not(#__nuxt), #nuxt-devtools-container, nuxt-devtools-frame { display: none !important }`,
})
await page.evaluate(() =>
  document.querySelector('.booklet').classList.add('ground-only')
)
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
console.log(`${pages} pages → ${out}`)
