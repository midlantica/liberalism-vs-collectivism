/**
 * A cannon shot under gravity, in chart pixels and seconds.
 *
 * Out of the muzzle, up to an apex, down to the floor; then bounces that die
 * away, each one shorter and lower than the last; then a roll that slows to a
 * stop on its mark. Every piece is solved in closed form, so the ball always
 * comes to rest exactly where it is told to, and the spin is the roll the
 * ball's own travel would give it.
 */

export interface ShotPlan {
  /** the ball's centre at the muzzle */
  from: [x: number, y: number]
  /** the top of its flight */
  apex: [x: number, y: number]
  /** the height of the ball's centre when it is sitting on the floor */
  floor: number
  /** where along the floor it comes to rest */
  rest: number
  radius: number
  /** px/s² */
  gravity: number
  /** the share of its vertical speed a bounce gives back */
  bounce: number
  /** the share of its horizontal speed each bounce keeps */
  grip: number
}

export interface ShotFrame {
  t: number
  x: number
  y: number
  /** how far the ball's foot is above the floor */
  height: number
  /** 0 in the air; up to ~0.1 for a moment at each hard landing */
  squash: number
  /** degrees turned since the muzzle */
  turn: number
}

export interface Shot {
  duration: number
  frames: ShotFrame[]
  /** the moments it hits the floor, and how hard */
  impacts: Array<{ t: number; x: number; speed: number }>
  /** where the ball is at time t, between frames */
  at: (t: number) => { x: number; y: number }
}

interface Piece {
  t0: number
  T: number
  x0: number
  y0: number
  vx: number
  vy: number
  ax: number
  ay: number
}

export function planShot(p: ShotPlan, fps = 60): Shot {
  const g = p.gravity
  const pieces: Piece[] = []
  const impacts: Shot['impacts'] = []
  let t = 0

  // the flight: up to the apex and down to the floor
  const rise = p.from[1] - p.apex[1]
  const tUp = Math.sqrt((2 * rise) / g)
  const tDown = Math.sqrt((2 * (p.floor - p.apex[1])) / g)
  let vx = (p.apex[0] - p.from[0]) / tUp
  pieces.push({
    t0: 0,
    T: tUp + tDown,
    x0: p.from[0],
    y0: p.from[1],
    vx,
    vy: -g * tUp,
    ax: 0,
    ay: g,
  })
  t = tUp + tDown
  let x = p.from[0] + vx * t
  let vIn = g * tDown
  impacts.push({ t, x, speed: vIn })

  // the bounces, until there is no bounce left in it
  for (;;) {
    const vUp = vIn * p.bounce
    if (vUp < 45) break
    vx *= p.grip
    const T = (2 * vUp) / g
    pieces.push({ t0: t, T, x0: x, y0: p.floor, vx, vy: -vUp, ax: 0, ay: g })
    t += T
    x += vx * T
    vIn = vUp
    impacts.push({ t, x, speed: vIn })
  }

  // the roll: slowing evenly to a stop on the mark
  const d = p.rest - x
  if (Math.sign(d) === Math.sign(vx) && Math.abs(d) > 0.5) {
    const T = (2 * d) / vx
    pieces.push({
      t0: t,
      T,
      x0: x,
      y0: p.floor,
      vx,
      vy: 0,
      ax: -vx / T,
      ay: 0,
    })
    t += T
  }
  const duration = t

  const at = (time: number) => {
    const s =
      pieces.find((q) => time <= q.t0 + q.T) ?? pieces[pieces.length - 1]!
    const u = Math.min(Math.max(time - s.t0, 0), s.T)
    return {
      x: s.x0 + s.vx * u + 0.5 * s.ax * u * u,
      y: Math.min(p.floor, s.y0 + s.vy * u + 0.5 * s.ay * u * u),
    }
  }

  // sample evenly, and on the exact moment of every landing, so the ball
  // always visibly touches the floor
  const times = new Set<number>()
  for (let i = 0; i * (1 / fps) < duration; i++) times.add(i / fps)
  for (const hit of impacts) times.add(hit.t)
  times.add(duration)

  const hardest = impacts[0]!.speed
  const SQUASH_FOR = 0.045
  const frames = [...times]
    .sort((a, b) => a - b)
    .map((time) => {
      const { x: bx, y } = at(time)
      let squash = 0
      for (const hit of impacts) {
        const near = 1 - Math.abs(time - hit.t) / SQUASH_FOR
        if (near > 0)
          squash = Math.max(squash, near * 0.1 * (hit.speed / hardest))
      }
      return {
        t: time,
        x: bx,
        y,
        height: p.floor - y,
        squash,
        // rolling left turns it anticlockwise: angle = distance / radius
        turn: (((bx - p.from[0]) / p.radius) * 180) / Math.PI,
      }
    })

  return { duration, frames, impacts, at }
}
