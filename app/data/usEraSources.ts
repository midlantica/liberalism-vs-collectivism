// The United States eras sources, read from the project's .txt at build time.
// Edit text-files/United-States-Eras-Sources.txt, not this file.
import raw from '~~/text-files/United-States-Eras-Sources.txt?raw'
import { parseSources } from '~/utils/sourcesText'

export const usEraSources = parseSources(raw)
