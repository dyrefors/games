/** Deterministic random numbers, so a splat keeps its shape between renders. */
export function seededRandom(seed: string): () => number {
  let h = 1779033703
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 3432918353) >>> 0
  return () => {
    h = (h + 0x6d2b79f5) >>> 0
    let t = Math.imul(h ^ (h >>> 15), h | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Everything within this distance of the middle of a unit splat is solid paint. */
export const SOLID_RADIUS = 0.42

const f = (n: number) => n.toFixed(3)

/**
 * A paint splat of radius ~1 around 0,0 as an SVG path: a wobbly center, arms
 * that end in round blobs, and loose drops. All parts wind clockwise so the
 * default fill rule merges them.
 */
export function splatPath(seed: string): string {
  const rnd = seededRandom(seed)
  const parts: string[] = []

  const n = 12
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2
    const r = 0.5 + rnd() * 0.14
    return [Math.cos(a) * r, Math.sin(a) * r]
  })
  const mid = (i: number) => {
    const [a, b] = [pts[i % n], pts[(i + 1) % n]]
    return `${f((a[0] + b[0]) / 2)} ${f((a[1] + b[1]) / 2)}`
  }
  parts.push(
    `M${mid(n - 1)}` + pts.map((p, i) => `Q${f(p[0])} ${f(p[1])} ${mid(i)}`).join('') + 'Z',
  )

  const arms = 10
  for (let i = 0; i < arms; i++) {
    const a = ((i + rnd() * 0.7) / arms) * Math.PI * 2
    const [cos, sin] = [Math.cos(a), Math.sin(a)]
    const at = (along: number, across: number) =>
      `${f(along * cos - across * sin)} ${f(along * sin + across * cos)}`
    const len = 0.68 + rnd() * 0.3
    const tip = 0.045 + rnd() * 0.06
    const neck = tip * 0.55
    parts.push(
      `M${at(0.4, -0.17)}Q${at(0.56, -neck)} ${at(len, -tip)}` +
        `A${f(tip)} ${f(tip)} 0 0 1 ${at(len, tip)}Q${at(0.56, neck)} ${at(0.4, 0.17)}Z`,
    )
    if (rnd() > 0.45) {
      const r = 0.02 + rnd() * 0.035
      const d = len + tip + 0.07 + rnd() * 0.16
      parts.push(
        `M${at(d - r, 0)}A${f(r)} ${f(r)} 0 0 1 ${at(d + r, 0)}A${f(r)} ${f(r)} 0 0 1 ${at(d - r, 0)}Z`,
      )
    }
  }
  return parts.join('')
}
