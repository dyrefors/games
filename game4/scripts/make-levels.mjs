/**
 * Makes all levels and writes src/constants/levels.ts. Run it with
 * `npm run levels` after changing the table below or the rules.
 *
 * For every level it shuffles many boards, keeps those that the solver can
 * finish, and picks the one whose difficulty is closest to what is wanted.
 * Difficulty is how often a careless player gets stuck: one who joins matching
 * animals when possible, picks at random otherwise, and never undoes.
 * The random numbers are seeded, so the same table always gives the same levels.
 */
import { writeFileSync } from 'node:fs'
import { availableParallelism } from 'node:os'
import { isMainThread, parentPort, Worker } from 'node:worker_threads'

const { isSolved, play, solve, usefulMoves } = await import('../src/utils/solver.ts')
const { LETTERS } = await import('../src/utils/gameLogic.ts')

/** stuck: wanted share of careless games that get stuck, from the first level to the last */
const CHAPTERS = [
  { kinds: [3, 3], empty: 2, stuck: [0, 0.1] },
  { kinds: [4, 4], empty: 2, stuck: [0, 0.25] },
  { kinds: [5, 5], empty: 2, stuck: [0.15, 0.4] },
  { kinds: [5, 6], empty: 2, stuck: [0.25, 0.5] },
  { kinds: [5, 6], empty: 2, stuck: [0.2, 0.5], asleep: [0.15, 0.5] },
  { kinds: [6, 7], empty: 2, stuck: [0.35, 0.6], asleep: [0.3, 0.6], asleepEvery: 2 },
  { kinds: [6, 7], empty: 1, stuck: [0.4, 0.65], locks: [[1]] },
  { kinds: [7, 8], empty: 2, stuck: [0.5, 0.7], locks: [[], [1], [1, 2]] },
  { kinds: [8, 8], empty: 2, stuck: [0.55, 0.75], locks: [[1], [2], [1, 2]], asleep: [0.3, 0.6], asleepEvery: 2 },
  { kinds: [8, 9], empty: 2, stuck: [0.6, 0.85], locks: [[], [1], [1, 2]], asleep: [0.4, 0.7], asleepEvery: 2 },
]

/** Levels that do not follow the table */
const SPECIAL = {
  1: { kinds: 2, height: 3, empty: 1, short: true },
  2: { kinds: 2, height: 4, empty: 1, short: true },
  3: { kinds: 3, height: 3, empty: 2 },
  4: { kinds: 3, height: 3, empty: 1 },
  // The first with hidden animals, and the first with a lock
  41: { kinds: 4, stuck: 0.1, asleep: 0.2 },
  61: { kinds: 5, stuck: 0.3 },
  91: { kinds: 8, asleep: 0.3, locks: [1], stuck: 0.5 },
  100: { kinds: 9, empty: 1, locks: [1, 3], asleep: 0.5, stuck: 0.9 },
}

const CANDIDATES = 40
const MAX_SHUFFLES = 2000
const MAX_NODES = 25_000
const CARELESS_GAMES = 100
const COUNT = 100

const mix = ([from, to], share) => from + (to - from) * share

function settings(id) {
  const c = Math.floor((id - 1) / 10)
  const step = (id - 1) % 10
  const chapter = CHAPTERS[c]
  const asleep = chapter.asleep && step % (chapter.asleepEvery ?? 1) === 0
  return {
    height: 4,
    kinds: step < 5 ? chapter.kinds[0] : chapter.kinds[1],
    empty: chapter.empty,
    stuck: mix(chapter.stuck, step / 9),
    asleep: asleep ? mix(chapter.asleep, step / 9) : 0,
    locks: chapter.locks?.[step % chapter.locks.length] ?? [],
    ...SPECIAL[id],
  }
}

/** Mulberry32 */
function randomFrom(seed) {
  let a = seed * 0x9e3779b9
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32
  }
}

function shuffle(items, random) {
  const list = [...items]
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]]
  }
  return list
}

function makeBoard({ kinds, height, empty, asleep, locks }, random) {
  const letters = shuffle(Object.keys(LETTERS), random).slice(0, kinds)
  const animals = shuffle(letters.flatMap(l => Array(height).fill(l)), random)
  const tubes = letters.map((_, i) => animals.slice(i * height, (i + 1) * height))
  // A tube that is almost done from the start gives too much away
  if (tubes.some(t => new Set(t).size < Math.min(kinds, height - 1))) return null
  const texts = tubes.map(t => t.join(''))
  if (asleep) {
    // Always from the bottom up, so nobody is awake below a sleeper
    texts.forEach((t, i) => {
      let n = 0
      while (n < height - 1 && random() < asleep) n++
      texts[i] = t.slice(0, n).toUpperCase() + t.slice(n)
    })
    const sleepers = texts.join('').replace(/[a-z]/g, '').length
    if (sleepers < Math.max(2, kinds * asleep)) return null
  }
  return [...texts, ...Array(empty).fill(''), ...locks.map(n => `#${n}`)]
}

function getsStuck(board, height, random) {
  let position = board
  for (let i = 0; i < 150; i++) {
    if (isSolved(position, height)) return false
    const moves = usefulMoves(position, height)
    if (moves.length === 0) return true
    const joins = moves.filter(m => position[m.to] !== '')
    const choice = joins.length > 0 ? joins : moves
    position = play(position, choice[Math.floor(random() * choice.length)], height)
  }
  return true
}

function makeLevel(id) {
  const wanted = settings(id)
  const { height } = wanted
  const random = randomFrom(id)
  let best = null
  let found = 0
  for (let i = 0; i < MAX_SHUFFLES && found < CANDIDATES; i++) {
    const board = makeBoard({ asleep: 0, locks: [], ...wanted }, random)
    if (!board) continue
    const result = solve(board, height, MAX_NODES)
    if (result.status !== 'solved') continue
    found++
    let stuck = 0
    for (let g = 0; g < CARELESS_GAMES; g++) stuck += getsStuck(board, height, random) / CARELESS_GAMES
    // Of two that are equally hard, the longer one is more fun
    const miss = Math.abs(stuck - (wanted.stuck ?? 0)) + result.moves.length / (wanted.short ? 100 : -100)
    if (!best || miss < best.miss) best = { board, moves: result.moves, stuck, miss }
  }
  if (!best) throw new Error(`No board found for level ${id}`)
  const solution = best.moves.map(m => m.from.toString(36) + m.to.toString(36)).join('')
  return { level: { id, height, tubes: best.board, solution }, stuck: best.stuck, wanted, found }
}

if (!isMainThread) {
  parentPort.on('message', id => parentPort.postMessage(makeLevel(id)))
} else {
  // The biggest levels take longest, so they go first
  const waiting = Array.from({ length: COUNT }, (_, i) => i + 1)
  const results = []
  const workers = Math.max(1, Math.floor(availableParallelism() * 0.75))
  await Promise.all(Array.from({ length: workers }, () => new Promise((resolve, reject) => {
    const worker = new Worker(new URL(import.meta.url))
    const next = () => {
      const id = waiting.pop()
      if (id) return worker.postMessage(id)
      void worker.terminate()
      resolve()
    }
    worker.on('message', result => { results.push(result); next() })
    worker.on('error', reject)
    next()
  })))

  results.sort((a, b) => a.level.id - b.level.id)
  for (const { level, stuck, wanted, found } of results) {
    console.log([
      String(level.id).padStart(3),
      `${wanted.kinds} kinds`,
      `${String(level.solution.length / 2).padStart(2)} moves`,
      `stuck ${stuck.toFixed(2)} (wanted ${(wanted.stuck ?? 0).toFixed(2)}, ${found} boards)`,
      level.tubes.join(' '),
    ].join('  '))
  }

  const rows = results.map(({ level: { id, height, tubes, solution } }) =>
    `  { id: ${id}, height: ${height}, tubes: [${tubes.map(t => `'${t}'`).join(', ')}], solution: '${solution}' },`)
  writeFileSync(new URL('../src/constants/levels.ts', import.meta.url), `import type { Level } from '../types/game.ts'

/** Made by scripts/make-levels.mjs; run \`npm run levels\` instead of editing. */
export const LEVELS: Level[] = [
${rows.join('\n')}
]
`)
}
