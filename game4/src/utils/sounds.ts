/** Web Audio API sound effects: no audio files needed, all synthesised. */

let ctx: AudioContext | null = null
let muted = false

export function setMuted(value: boolean) {
  muted = value
}

/** Null when muted or when the browser has no audio. */
function getCtx(): AudioContext | null {
  if (muted || typeof AudioContext === 'undefined') return null
  ctx ??= new AudioContext()
  if (ctx.state === 'suspended') void ctx.resume()
  return ctx
}

function tone(
  from: number,
  to: number,
  duration: number,
  type: OscillatorType,
  peak: number,
  delay = 0,
) {
  const ac = getCtx()
  if (!ac) return
  const start = ac.currentTime + delay
  const osc = ac.createOscillator()
  const gain = ac.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(from, start)
  osc.frequency.exponentialRampToValueAtTime(to, start + duration)
  gain.gain.setValueAtTime(peak, start)
  gain.gain.exponentialRampToValueAtTime(0.001, start + duration)
  osc.connect(gain).connect(ac.destination)
  osc.start(start)
  osc.stop(start + duration)
}

export const playLift = () => tone(420, 640, 0.1, 'sine', 0.16)
export const playPutBack = () => tone(560, 400, 0.1, 'sine', 0.12)

/** One soft plop per animal, each a bit higher */
export const playHop = (count: number, delay: number, step: number) => {
  for (let i = 0; i < count; i++) tone(300 + i * 60, 520 + i * 90, 0.13, 'sine', 0.2, delay + i * step)
}

export const playNope = () => tone(240, 170, 0.14, 'triangle', 0.14)
export const playUndo = () => tone(520, 300, 0.16, 'sine', 0.15)
export const playHint = () => [880, 1175].forEach((f, i) => tone(f, f, 0.22, 'sine', 0.12, i * 0.1))
export const playWake = (delay: number) => tone(500, 980, 0.18, 'triangle', 0.12, delay)
export const playUnlock = (delay: number) =>
  [1300, 1750].forEach((f, i) => tone(f, f, 0.09, 'square', 0.04, delay + i * 0.09))

/** A little lullaby: the tube is asleep */
export const playTubeDone = (delay: number) =>
  [784, 659, 523].forEach((f, i) => tone(f, f, 0.34, 'triangle', 0.18, delay + i * 0.13))

export const playWin = () =>
  [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, f, 0.32, 'triangle', 0.25, i * 0.11))
