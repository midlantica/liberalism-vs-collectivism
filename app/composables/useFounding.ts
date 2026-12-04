/**
 * One sheet for the founding texts (FoundingTexts.vue, in the last section).
 * The timeline's Declaration, Constitution and Bill of Rights cards open it
 * from here, so the whole text is a click away wherever the reader is.
 */
export function useFounding() {
  /** the latest request; `n` counts them, so the same text can open twice */
  const request = useState<{ id: string; n: number } | null>(
    'founding-request',
    () => null
  )
  function openFounding(id: string) {
    request.value = { id, n: (request.value?.n ?? 0) + 1 }
  }
  return { request, openFounding }
}
