// Freedom axis colour: 0 = total state (red) → 50 (purple) → 100 = liberty (blue)

const RED = [163, 38, 38] as const // #a32626
const PURPLE = [122, 47, 122] as const // #7a2f7a
const BLUE = [43, 111, 214] as const // #2b6fd6

function lerp(a: number, b: number, t: number): number {
  return Math.round(a + (b - a) * t)
}

export function freedomColor(freedom: number, alpha = 1): string {
  const f = Math.max(0, Math.min(100, freedom))
  let from: readonly number[]
  let to: readonly number[]
  let t: number
  if (f <= 50) {
    from = RED
    to = PURPLE
    t = f / 50
  } else {
    from = PURPLE
    to = BLUE
    t = (f - 50) / 50
  }
  const r = lerp(from[0]!, to[0]!, t)
  const g = lerp(from[1]!, to[1]!, t)
  const b = lerp(from[2]!, to[2]!, t)
  return alpha >= 1
    ? `rgb(${r}, ${g}, ${b})`
    : `rgba(${r}, ${g}, ${b}, ${alpha})`
}

/** Build a vertical CSS gradient from a list of freedom values, evenly spaced. */
export function freedomGradient(values: number[]): string {
  if (values.length === 0) return freedomColor(10)
  if (values.length === 1) return freedomColor(values[0]!)
  const stops = values.map((v, i) => {
    const pct = (i / (values.length - 1)) * 100
    return `${freedomColor(v)} ${pct.toFixed(1)}%`
  })
  return `linear-gradient(to bottom, ${stops.join(', ')})`
}
