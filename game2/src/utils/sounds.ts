/** Web Audio API sound effects — no audio files needed, all synthesised. */

let ctx: AudioContext | null = null

function getCtx(): AudioContext {
  if (!ctx) ctx = new AudioContext()
  return ctx
}

function playTone(
  frequency: number,
  duration: number,
  type: OscillatorType = 'sine',
  gainPeak = 0.3,
  detune = 0,
) {
  const ac = getCtx()
  const osc = ac.createOscillator()
  const gain = ac.createGain()
  osc.connect(gain)
  gain.connect(ac.destination)
  osc.type = type
  osc.frequency.setValueAtTime(frequency, ac.currentTime)
  osc.detune.setValueAtTime(detune, ac.currentTime)
  gain.gain.setValueAtTime(gainPeak, ac.currentTime)
  gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + duration)
  osc.start(ac.currentTime)
  osc.stop(ac.currentTime + duration)
}

function playNoise(duration: number, gainPeak = 0.15) {
  const ac = getCtx()
  const bufferSize = ac.sampleRate * duration
  const buffer = ac.createBuffer(1, bufferSize, ac.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1

  const source = ac.createBufferSource()
  source.buffer = buffer

  const filter = ac.createBiquadFilter()
  filter.type = 'bandpass'
  filter.frequency.value = 800

  const gain = ac.createGain()
  gain.gain.setValueAtTime(gainPeak, ac.currentTime)
  gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + duration)

  source.connect(filter)
  filter.connect(gain)
  gain.connect(ac.destination)
  source.start()
}

export function playSplash() {
  // Water rushing — filtered noise burst
  playNoise(0.4, 0.2)
  playTone(300, 0.25, 'sine', 0.15)
}

export function playSquirt() {
  // Shampoo squirt — descending tone
  const ac = getCtx()
  const osc = ac.createOscillator()
  const gain = ac.createGain()
  osc.connect(gain)
  gain.connect(ac.destination)
  osc.type = 'sawtooth'
  osc.frequency.setValueAtTime(600, ac.currentTime)
  osc.frequency.exponentialRampToValueAtTime(200, ac.currentTime + 0.25)
  gain.gain.setValueAtTime(0.2, ac.currentTime)
  gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.3)
  osc.start(ac.currentTime)
  osc.stop(ac.currentTime + 0.3)
}

export function playScrub() {
  // Scrubbing — repeated short noise bursts
  for (let i = 0; i < 3; i++) {
    setTimeout(() => playNoise(0.12, 0.1), i * 100)
  }
}

export function playRinse2() {
  // Second rinse — gentle water whoosh
  playNoise(0.5, 0.18)
  playTone(400, 0.4, 'sine', 0.1)
}

export function playWoosh() {
  // Drying — airy whoosh
  const ac = getCtx()
  const osc = ac.createOscillator()
  const gain = ac.createGain()
  osc.connect(gain)
  gain.connect(ac.destination)
  osc.type = 'sine'
  osc.frequency.setValueAtTime(200, ac.currentTime)
  osc.frequency.exponentialRampToValueAtTime(800, ac.currentTime + 0.3)
  osc.frequency.exponentialRampToValueAtTime(200, ac.currentTime + 0.6)
  gain.gain.setValueAtTime(0.15, ac.currentTime)
  gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.7)
  osc.start(ac.currentTime)
  osc.stop(ac.currentTime + 0.7)
}

export function playSuccess() {
  // Happy jingle — ascending arpeggio
  const notes = [523, 659, 784, 1047]
  notes.forEach((freq, i) => {
    setTimeout(() => playTone(freq, 0.3, 'triangle', 0.25), i * 120)
  })
}

export function playError() {
  // Oops tone — descending dissonant pair
  playTone(300, 0.25, 'sawtooth', 0.2)
  playTone(280, 0.3, 'sawtooth', 0.15, -20)
}
