// Flatten the finished Spectrum chart to one picture: public/political-spectrum.png
//
// The chart on the page is a stack of live layers (SpectrumStage.vue). This
// opens the page in a headless browser, lets the story run to its last step,
// and photographs the board at twice its own 1080 x 1161 size, so the file
// readers download or copy is exactly the chart they see. Run it again
// whenever the chart changes.
//
//   pnpm dev                          (in another terminal)
//   node scripts/render-spectrum.mjs  [http://localhost:3000]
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
  new URL('../public/political-spectrum.png', import.meta.url)
)

const { chromium } = playwright()
const browser = await chromium.launch()
const page = await browser.newPage({
  viewport: { width: 1700, height: 1450 },
  deviceScaleFactor: 2,
})
// not 'networkidle': the dev server's live-reload connection never goes quiet
await page.goto(`${base}/spectrum`, { waitUntil: 'load', timeout: 90000 })
await page.waitForTimeout(4000) // the art layers and fonts arrive
await page.evaluate(() => {
  const steps = document.querySelectorAll('#spectrum .step')
  steps[steps.length - 1].scrollIntoView({ block: 'center' })
})
// the board at its own size, on whole pixels, with nothing over or around it
await page.addStyleTag({
  content: `
    #spectrum .stage-col { padding: 144px 0 12px 0 !important }
    #spectrum .board { transform: none !important; transition: none !important; box-shadow: none !important }
    #spectrum .stage-view { overflow: visible !important }
    #spectrum .stage-edge, #spectrum .save-chart { display: none !important }
  `,
})
await page.waitForTimeout(3000) // every layer's transition has finished
// on the last step the pinned column can be pushed a fraction of a pixel past
// its stop by the end of the section, which leaves the board between pixels
// (resampled, with a sliver of the page in the shot). Back up just enough for
// the column to sit at its stop, on whole pixels.
const box = (sel) =>
  page.locator(sel).evaluate((e) => e.getBoundingClientRect().toJSON())
const col = await box('#spectrum .stage-col')
if (col.top < 0) {
  await page.evaluate((d) => window.scrollBy(0, d), Math.floor(col.top))
  await page.waitForTimeout(500)
}
// the left nav is 8.4rem (134.4px) wide, which leaves the board between
// pixels; nudge the column right by the leftover fraction
let { x, y } = await box('#spectrum .board')
if (x % 1) {
  await page.addStyleTag({
    content: `#spectrum .stage-col { margin-left: ${Math.ceil(x) - x}px !important }`,
  })
  await page.waitForTimeout(300)
  ;({ x, y } = await box('#spectrum .board'))
}
if (x % 1 || y % 1)
  throw new Error(`the board is off the pixel grid: ${x}, ${y}`)
await page.mouse.move(0, 0)
// a clip of the viewport, not an element shot, which would scroll the page
// first and knock the board off the grid again
await page.screenshot({
  path: out,
  clip: { x, y, width: 1080, height: 1161 },
})
await browser.close()
console.log(`wrote ${out}`)
