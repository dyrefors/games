export interface Chapter {
  name: string
  /** Stars of the constellation, on a 100 x 60 sky */
  stars: [number, number][]
  /** Pairs of star indexes */
  lines: [number, number][]
}

const loop = (n: number): [number, number][] =>
  Array.from({ length: n }, (_, i) => [i, (i + 1) % n])

/** One per ten levels. The constellation lights up when all ten are finished. */
export const CHAPTERS: Chapter[] = [
  { name: 'The Kite', stars: [[50, 6], [68, 24], [50, 44], [32, 24], [62, 55]], lines: [...loop(4), [2, 4]] },
  { name: 'The Fish', stars: [[18, 30], [40, 14], [62, 30], [40, 46], [82, 14], [82, 46]], lines: [...loop(4), [2, 4], [4, 5], [5, 2]] },
  { name: 'The Boat', stars: [[16, 40], [84, 40], [70, 55], [30, 55], [50, 40], [50, 5], [74, 32]], lines: [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 4]] },
  { name: 'The Crown', stars: [[22, 52], [16, 14], [36, 32], [50, 8], [64, 32], [84, 14], [78, 52]], lines: loop(7) },
  { name: 'The House', stars: [[28, 54], [28, 28], [50, 7], [72, 28], [72, 54]], lines: [...loop(5), [1, 3]] },
  { name: 'The Heart', stars: [[50, 54], [24, 30], [26, 12], [40, 8], [50, 19], [60, 8], [74, 12], [76, 30]], lines: loop(8) },
  { name: 'The Key', stars: [[14, 30], [26, 16], [40, 30], [26, 44], [86, 30], [86, 46], [70, 30], [70, 42]], lines: [...loop(4), [2, 6], [6, 4], [4, 5], [6, 7]] },
  { name: 'The Butterfly', stars: [[50, 18], [50, 44], [22, 8], [18, 34], [32, 54], [78, 8], [82, 34], [68, 54]], lines: [[0, 1], [0, 2], [2, 3], [3, 1], [1, 4], [4, 3], [0, 5], [5, 6], [6, 1], [1, 7], [7, 6]] },
  { name: 'The Whale', stars: [[12, 34], [28, 16], [54, 16], [72, 34], [88, 12], [92, 30], [60, 50], [26, 50]], lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 3], [3, 6], [6, 7], [7, 0]] },
  { name: 'The Rocket', stars: [[50, 4], [62, 18], [62, 42], [76, 55], [50, 47], [24, 55], [38, 42], [38, 18]], lines: [...loop(8), [1, 7], [2, 6]] },
]
