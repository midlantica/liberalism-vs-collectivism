/**
 * One sheet for the founding texts (FoundingTexts.vue, in the last section).
 * The timeline's Declaration, Constitution and Bill of Rights cards open it
 * from here, so the whole text is a click away wherever the reader is; so
 * does an address that names one (/constitution/article-1/section-8).
 */
export interface FoundingRequest {
  id: string
  /** a place in it to open at: 'article-1/section-8' (utils/foundingLinks.ts) */
  part?: string
  /** the Constitution as signed in 1787 */
  signed?: boolean
  /** today's reading with the changes marked */
  marked?: boolean
  /** counts the requests, so the same text can open twice */
  n: number
}

export function useFounding() {
  /** the latest request */
  const request = useState<FoundingRequest | null>(
    'founding-request',
    () => null
  )
  /** the address of what the open sheet shows; null when it is shut */
  const here = useState<string | null>('founding-here', () => null)
  function openFounding(
    id: string,
    at: Omit<FoundingRequest, 'id' | 'n'> = {}
  ) {
    request.value = { id, ...at, n: (request.value?.n ?? 0) + 1 }
  }
  return { request, here, openFounding }
}
