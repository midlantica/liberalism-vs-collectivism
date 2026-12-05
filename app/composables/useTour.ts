/**
 * One walk-through for the whole page (GalleryTour.vue, mounted once in the
 * page). A card with a gallery (data/galleries.ts) opens it from here.
 */
export function useTour() {
  /** the latest request; `n` counts them, so the same tour can open twice */
  const request = useState<{ id: string; title: string; n: number } | null>(
    'tour-request',
    () => null
  )
  function openTour(id: string, title: string) {
    request.value = { id, title, n: (request.value?.n ?? 0) + 1 }
  }
  return { request, openTour }
}
