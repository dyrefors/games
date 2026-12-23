import type { ReactNode } from 'react'
import type { Animal } from '../types/game.ts'
import { ANIMALS } from '../constants/animals.ts'

const INK = '#1b1d3a'

interface Look {
  /** Ears and such, behind the head */
  back?: ReactNode
  /** Patches, nose and mouth, on the head */
  front: ReactNode
  /** Distance of the eyes from the middle, and their height */
  eyes: [number, number]
}

const line = { fill: 'none', stroke: INK, strokeWidth: 3.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const
const smile = <path d="M43 69 Q46.5 74 50 69 Q53.5 74 57 69" {...line} />

/** Every animal differs in outline too, so the game does not depend on telling colors apart */
const LOOKS: Record<Animal, Look> = {
  pig: {
    back: <path d="M16 40 L13 11 L42 22Z M84 40 L87 11 L58 22Z" fill="#f0699f" stroke="#f0699f" strokeWidth="5" strokeLinejoin="round" />,
    front: <>
      <ellipse cx="50" cy="64" rx="17" ry="12.5" fill="#f0699f" />
      <ellipse cx="43.5" cy="64" rx="3.2" ry="5" fill={INK} />
      <ellipse cx="56.5" cy="64" rx="3.2" ry="5" fill={INK} />
    </>,
    eyes: [19, 46],
  },
  frog: {
    back: <><circle cx="27" cy="24" r="17" fill="#5fcb58" /><circle cx="73" cy="24" r="17" fill="#5fcb58" /></>,
    front: <>
      <circle cx="27" cy="25" r="11.5" fill="#fff" /><circle cx="73" cy="25" r="11.5" fill="#fff" />
      <path d="M25 60 Q50 84 75 60" {...line} strokeWidth="4.5" />
      <circle cx="45" cy="50" r="1.8" fill={INK} /><circle cx="55" cy="50" r="1.8" fill={INK} />
    </>,
    eyes: [23, 25],
  },
  chick: {
    back: <path d="M50 22 Q38 12 41 4 Q48 6 50 13 Q53 3 61 5 Q61 14 50 22Z" fill="#ffd83d" stroke="#ffd83d" strokeWidth="3" strokeLinejoin="round" />,
    front: <>
      <path d="M37 58 L50 50 L63 58 L50 73Z" fill="#ff8a1c" stroke="#ff8a1c" strokeWidth="4" strokeLinejoin="round" />
      <path d="M37 59 H63" {...line} strokeWidth="2.5" />
      <circle cx="22" cy="62" r="6" fill="#ffb01f" /><circle cx="78" cy="62" r="6" fill="#ffb01f" />
    </>,
    eyes: [20, 47],
  },
  fox: {
    back: <>
      <path d="M13 48 L12 5 L45 24Z M87 48 L88 5 L55 24Z" fill="#ff8427" stroke="#ff8427" strokeWidth="5" strokeLinejoin="round" />
      <path d="M20 32 L19 15 L33 24Z M80 32 L81 15 L67 24Z" fill={INK} />
    </>,
    front: <>
      <path d="M11.5 58 Q34 52 50 72 Q66 52 88.5 58 Q82 94 50 94.5 Q18 94 11.5 58Z" fill="#fff" />
      <ellipse cx="50" cy="71" rx="7.5" ry="6" fill={INK} />
    </>,
    eyes: [19, 48],
  },
  cat: {
    back: <>
      <path d="M14 46 L17 8 L46 24Z M86 46 L83 8 L54 24Z" fill="#a873ea" stroke="#a873ea" strokeWidth="5" strokeLinejoin="round" />
      <path d="M22 31 L23 18 L34 25Z M78 31 L77 18 L66 25Z" fill="#ffb3d9" />
    </>,
    front: <>
      <path d="M50 19 V31 M39 21 V29 M61 21 V29" {...line} stroke="#7a44c0" strokeWidth="5" />
      <path d="M45 60 H55 L50 66Z" fill="#ffb3d9" stroke="#ffb3d9" strokeWidth="3" strokeLinejoin="round" />
      {smile}
      <path d="M12 58 L28 61 M12 70 L28 68 M88 58 L72 61 M88 70 L72 68" {...line} strokeWidth="2.5" />
    </>,
    eyes: [19, 48],
  },
  bear: {
    back: <>
      <circle cx="21" cy="24" r="15" fill="#a56a3a" /><circle cx="79" cy="24" r="15" fill="#a56a3a" />
      <circle cx="21" cy="24" r="7.5" fill="#e8bd8c" /><circle cx="79" cy="24" r="7.5" fill="#e8bd8c" />
    </>,
    front: <>
      <ellipse cx="50" cy="68" rx="20" ry="16" fill="#e8bd8c" />
      <ellipse cx="50" cy="61" rx="7.5" ry="5.5" fill={INK} />
      <path d="M50 66 V72 M42 73 Q50 80 58 73" {...line} />
    </>,
    eyes: [19, 46],
  },
  koala: {
    back: <>
      <circle cx="16" cy="36" r="16" fill="#8492a8" /><circle cx="84" cy="36" r="16" fill="#8492a8" />
      <circle cx="16" cy="37" r="9" fill="#f3dfe6" /><circle cx="84" cy="37" r="9" fill="#f3dfe6" />
    </>,
    front: <>
      <ellipse cx="50" cy="59" rx="10" ry="15" fill={INK} />
      <path d="M42 81 Q50 86 58 81" {...line} />
    </>,
    eyes: [23, 48],
  },
  bunny: {
    back: <>
      <ellipse cx="34" cy="22" rx="11" ry="21" fill="#fff6f2" /><ellipse cx="66" cy="22" rx="11" ry="21" fill="#fff6f2" />
      <ellipse cx="34" cy="22" rx="5" ry="14" fill="#ff9dbd" /><ellipse cx="66" cy="22" rx="5" ry="14" fill="#ff9dbd" />
    </>,
    front: <>
      <rect x="44" y="70" width="12" height="11" rx="2.5" fill="#fff" stroke={INK} strokeWidth="2.5" />
      <path d="M50 71 V80" {...line} strokeWidth="2" />
      <path d="M45 61 H55 L50 66Z" fill="#ff6f9f" stroke="#ff6f9f" strokeWidth="3" strokeLinejoin="round" />
      {smile}
      <circle cx="24" cy="66" r="6.5" fill="#ffc4d6" /><circle cx="76" cy="66" r="6.5" fill="#ffc4d6" />
    </>,
    eyes: [18, 52],
  },
  penguin: {
    front: <>
      <path d="M50 42 Q38 24 24 34 Q10 48 20 72 Q32 92 50 92 Q68 92 80 72 Q90 48 76 34 Q62 24 50 42Z" fill="#fff" />
      <path d="M40 61 L50 56 L60 61 L50 71Z" fill="#ffa51f" stroke="#ffa51f" strokeWidth="4" strokeLinejoin="round" />
    </>,
    eyes: [17, 50],
  },
}

interface Props {
  animal: Animal
  /** hidden: only a dark shape, the same for all animals */
  mood: 'awake' | 'sleeping' | 'hidden'
}

export function AnimalFace({ animal, mood }: Props) {
  // A hidden animal must not give itself away, not even in the page source
  if (mood === 'hidden') {
    return (
      <svg className="face" viewBox="0 0 100 100" data-mood="hidden" aria-hidden="true">
        <circle cx="50" cy="55" r="40" fill="#31487c" stroke="#6b86c4" strokeWidth="3" strokeDasharray="7 6" />
        <path d="M37 41 H61 L37 69 H61" fill="none" stroke="#b9cdf8" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
  const { back, front, eyes: [dx, y] } = LOOKS[animal]
  return (
    <svg className="face" viewBox="0 0 100 100" data-mood={mood} aria-hidden="true">
      {back}
      <circle cx="50" cy="55" r="40" fill={ANIMALS[animal].hex} />
      {front}
      <g className="eyes-open" fill={INK}>
        {[50 - dx, 50 + dx].map(x => (
          <g key={x}>
            <circle cx={x} cy={y} r="6.5" />
            <circle cx={x + 2.2} cy={y - 2.2} r="2.2" fill="#fff" />
          </g>
        ))}
      </g>
      <g className="eyes-closed">
        {[50 - dx, 50 + dx].map(x => <path key={x} d={`M${x - 7} ${y - 1} Q${x} ${y + 7} ${x + 7} ${y - 1}`} {...line} strokeWidth="4" />)}
      </g>
    </svg>
  )
}
