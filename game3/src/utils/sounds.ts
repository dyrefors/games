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

function noise(duration: number, peak: number, freqFrom: number, freqTo: number) {
  const ac = getCtx()
  if (!ac) return
  const buffer = ac.createBuffer(1, Math.ceil(ac.sampleRate * duration), ac.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1

  const source = ac.createBufferSource()
  source.buffer = buffer
  const filter = ac.createBiquadFilter()
  filter.type = 'bandpass'
  filter.frequency.setValueAtTime(freqFrom, ac.currentTime)
  filter.frequency.exponentialRampToValueAtTime(freqTo, ac.currentTime + duration)
  const gain = ac.createGain()
  gain.gain.setValueAtTime(peak, ac.currentTime)
  gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + duration)
  source.connect(filter).connect(gain).connect(ac.destination)
  source.start()
}

/** Bubble pop; each color in the picker has its own pitch */
export const playPick = (index: number) => tone(360 + index * 60, 620 + index * 80, 0.12, 'sine', 0.2)

export const playThrow = () => noise(0.35, 0.12, 400, 1800)

export function playSplat() {
  noise(0.22, 0.45, 1400, 220)
  tone(190, 55, 0.18, 'sine', 0.35)
}

export function playWrong() {
  noise(0.18, 0.25, 900, 200)
  tone(320, 130, 0.35, 'triangle', 0.2, 0.08)
}

export const playTick = () => tone(900, 850, 0.05, 'square', 0.05)

export const playWin = () =>
  [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, f, 0.32, 'triangle', 0.25, i * 0.11))

export const playTimeUp = () =>
  [440, 370, 311].forEach((f, i) => tone(f, f * 0.97, 0.34, 'triangle', 0.2, i * 0.2))
