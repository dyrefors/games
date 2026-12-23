import type { Point } from '../types/game.ts'
import { splatPath } from './splat.ts'

/** A drawable thing on the overlay. Returns false when it is finished. */
type Effect = (ctx: CanvasRenderingContext2D, now: number, dt: number) => boolean

interface Throw {
  from: Point
  to: Point
  color: string
  /** Splat radius at impact, in screen pixels */
  radius: number
  seed: string
  /** The paint matches: otherwise it slides off again */
  sticks: boolean
  onLand: () => void
}

const TAU = Math.PI * 2
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n))

/**
 * Draws flying paint on a full-window canvas above the game. It only runs
 * frames while there is something to draw.
 */
export class PaintEngine {
  private canvas: HTMLCanvasElement
  private ctx: CanvasRenderingContext2D | null
  private effects: Effect[] = []
  private frame = 0
  private last = 0
  private calm: MediaQueryList

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas
    this.ctx = canvas.getContext('2d')
    this.calm = window.matchMedia('(prefers-reduced-motion: reduce)')
    window.addEventListener('resize', this.resize)
    this.resize()
  }

  destroy() {
    window.removeEventListener('resize', this.resize)
    cancelAnimationFrame(this.frame)
    this.effects = []
  }

  private resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2)
    this.canvas.width = window.innerWidth * ratio
    this.canvas.height = window.innerHeight * ratio
    this.ctx?.setTransform(ratio, 0, 0, ratio, 0, 0)
  }

  private add(effect: Effect) {
    this.effects.push(effect)
    if (!this.frame) {
      this.last = performance.now()
      this.frame = requestAnimationFrame(this.step)
    }
  }

  private step = () => {
    const now = performance.now()
    const dt = Math.min(now - this.last, 50) / 1000
    this.last = now
    const { ctx } = this
    if (!ctx) return
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)

    // Effects may add new effects while they run
    const current = this.effects
    this.effects = []
    const alive = current.filter(effect => {
      ctx.save()
      const more = effect(ctx, now, dt)
      ctx.restore()
      return more
    })
    this.effects = [...alive, ...this.effects]
    this.frame = this.effects.length ? requestAnimationFrame(this.step) : 0
  }

  throwPaint(t: Throw) {
    if (this.calm.matches || !this.ctx) {
      t.onLand()
      return
    }
    const { from, to } = t
    const dist = Math.hypot(to.x - from.x, to.y - from.y)
    const duration = clamp(dist * 0.9, 380, 620)
    const height = clamp(dist * 0.32, 60, 200)
    const size = clamp(t.radius * 0.34, 12, 30)
    const start = performance.now()

    this.add((ctx, now, dt) => {
      const p = clamp((now - start) / duration, 0, 1)
      if (p === 1) {
        this.impact(t)
        t.onLand()
        return false
      }
      const x = from.x + (to.x - from.x) * p
      const ground = from.y + (to.y - from.y) * p
      const y = ground - 4 * height * p * (1 - p)
      const vx = to.x - from.x
      const vy = to.y - from.y - 4 * height * (1 - 2 * p)
      // Closest to the viewer mid-flight, then away and onto the paper
      const r = size * (1 + 0.9 * Math.sin(Math.PI * p))

      ctx.fillStyle = 'rgba(0,0,0,.13)'
      ctx.beginPath()
      ctx.ellipse(x, ground + 10, r, r * 0.4, 0, 0, TAU)
      ctx.fill()

      if (Math.random() < dt * 70) {
        this.droplet({ x, y }, vx * 0.35, vy * 0.35, 2 + Math.random() * r * 0.22, t.color, 0.4)
      }

      ctx.translate(x, y)
      ctx.rotate(Math.atan2(vy, vx))
      const wobble = 1 + 0.1 * Math.sin(now / 28)
      const [len, wide] = [r * 1.15 * wobble, (r * 0.95) / wobble]
      ctx.fillStyle = t.color
      ctx.beginPath()
      ctx.moveTo(len, 0)
      ctx.bezierCurveTo(len, wide * 1.2, -len * 0.4, wide * 1.2, -len * 1.1, wide * 0.3)
      ctx.quadraticCurveTo(-len * 2.3, 0, -len * 1.1, -wide * 0.3)
      ctx.bezierCurveTo(-len * 0.4, -wide * 1.2, len, -wide * 1.2, len, 0)
      ctx.fill()
      ctx.fillStyle = 'rgba(255,255,255,.55)'
      ctx.beginPath()
      ctx.ellipse(len * 0.35, -wide * 0.42, len * 0.26, wide * 0.15, 0.3, 0, TAU)
      ctx.fill()
      return true
    })
  }

  private impact({ to, color, radius, seed, sticks }: Throw) {
    const shape = new Path2D(splatPath(seed))
    const start = performance.now()
    const hold = sticks ? 200 : 320
    const fade = sticks ? 450 : 700

    this.add((ctx, now) => {
      const age = now - start
      const grow = clamp(age / 110, 0, 1)
      const leaving = clamp((age - hold) / fade, 0, 1)
      if (leaving === 1) return false
      ctx.globalAlpha = 1 - leaving * leaving
      // Wrong paint loses its grip and slides down the paper
      const slide = sticks ? 0 : leaving * leaving
      ctx.translate(to.x, to.y + slide * radius * 1.7)
      const scale = radius * (0.35 + 0.65 * grow + 0.12 * Math.sin(Math.PI * grow))
      ctx.scale(scale * (1 - slide * 0.35), scale * (1 + slide * 0.6))
      ctx.fillStyle = color
      ctx.fill(shape)
      return true
    })

    for (let i = 0; i < 20; i++) {
      const a = Math.random() * TAU
      const speed = radius * (2.5 + Math.random() * 6)
      this.droplet(
        to, Math.cos(a) * speed, Math.sin(a) * speed - radius,
        2 + Math.random() * radius * 0.08, color, 0.35 + Math.random() * 0.35,
      )
    }
  }

  private droplet(at: Point, vx: number, vy: number, r: number, color: string, life: number) {
    let { x, y } = at
    let age = 0
    this.add((ctx, _now, dt) => {
      age += dt
      if (age >= life) return false
      vy += 900 * dt
      x += vx * dt
      y += vy * dt
      const speed = Math.hypot(vx, vy)
      ctx.globalAlpha = clamp((1 - age / life) * 3, 0, 1)
      ctx.fillStyle = color
      ctx.translate(x, y)
      ctx.rotate(Math.atan2(vy, vx))
      ctx.beginPath()
      ctx.ellipse(0, 0, r * (1 + Math.min(speed / 700, 1.2)), r, 0, 0, TAU)
      ctx.fill()
      return true
    })
  }

  /** Paint fountains from the bottom of the window when a picture is finished */
  celebrate(colors: string[]) {
    if (this.calm.matches || !this.ctx) return
    const [w, h] = [window.innerWidth, window.innerHeight]
    for (let burst = 0; burst < 5; burst++) {
      const start = performance.now() + burst * 170
      const x = w * (0.12 + 0.19 * burst)
      this.add((_ctx, now) => {
        if (now < start) return true
        for (let i = 0; i < 22; i++) {
          const up = Math.sqrt(2 * 900 * h) * (0.55 + Math.random() * 0.42)
          this.droplet(
            { x, y: h + 10 }, (Math.random() - 0.5) * w * 0.35, -up,
            4 + Math.random() * 10, colors[i % colors.length], 2.6,
          )
        }
        return false
      })
    }
  }
}
