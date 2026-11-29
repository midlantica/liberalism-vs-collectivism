import { tyrants, heroes, type Face, type Side } from '~/data/axisPeople'
import { images } from '~/data/images'

/**
 * One quote card for the whole page (VoiceCard.vue, mounted once in the
 * page). Anything that shows one of the faces in data/axisPeople.ts — the
 * introduction's portraits, a timeline card's picture — opens it from here.
 */

/** a face by its `p-…` key, with the side it stands on */
export function findVoice(key?: string): { face: Face; side: Side } | null {
  if (!key) return null
  const src = images[key]?.src
  if (!src) return null
  const state = tyrants.find((p) => p.key === key)
  if (state) return { face: { ...state, src }, side: 'state' }
  const liberty = heroes.find((p) => p.key === key)
  if (liberty) return { face: { ...liberty, src }, side: 'liberty' }
  return null
}

export function useVoice() {
  /** the latest request; `n` counts them, so the same face can open twice */
  const request = useState<{ face: Face; side: Side; n: number } | null>(
    'voice-request',
    () => null
  )
  function openVoice(face: Face, side: Side) {
    request.value = { face, side, n: (request.value?.n ?? 0) + 1 }
  }
  return { request, openVoice }
}
