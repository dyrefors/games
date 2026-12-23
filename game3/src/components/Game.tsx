import { useCallback, useState } from 'react'
import type { Category, Picture, Speed } from '../types/game.ts'
import { CATEGORIES } from '../constants/pictures.ts'
import {
  loadCategory, loadMuted, loadProgress, loadSpeed, saveCategory, saveMuted, saveSpeed, saveStars,
} from '../utils/storage.ts'
import { setMuted } from '../utils/sounds.ts'
import { PlayScreen } from './PlayScreen.tsx'
import { StartScreen } from './StartScreen.tsx'

interface Round {
  picture: Picture
  /** New key for every attempt, so a round always starts clean */
  attempt: number
}

export function Game() {
  const [round, setRound] = useState<Round | null>(null)
  const [progress, setProgress] = useState(loadProgress)
  const [speed, setSpeed] = useState(loadSpeed)
  const [category, setCategory] = useState(
    () => CATEGORIES.find(c => c.id === loadCategory()) ?? CATEGORIES[0],
  )
  const [isMuted, setIsMuted] = useState(() => {
    const value = loadMuted()
    setMuted(value)
    return value
  })

  const toggleMuted = () => {
    setMuted(!isMuted)
    saveMuted(!isMuted)
    setIsMuted(!isMuted)
  }

  const changeSpeed = (next: Speed) => {
    saveSpeed(next)
    setSpeed(next)
  }

  const changeCategory = (next: Category) => {
    saveCategory(next.id)
    setCategory(next)
  }

  const start = (picture: Picture) =>
    setRound(r => ({ picture, attempt: (r?.attempt ?? 0) + 1 }))

  /** The next picture of the same category, starting over after the last */
  const startNext = (current: Picture) => {
    const { pictures } = category
    start(pictures[(pictures.indexOf(current) + 1) % pictures.length])
  }

  const handleWin = useCallback((pictureId: string, stars: number) => {
    setProgress(p => saveStars(p, pictureId, stars))
  }, [])

  if (!round) {
    return (
      <StartScreen
        category={category}
        progress={progress}
        speed={speed}
        muted={isMuted}
        onCategory={changeCategory}
        onSpeed={changeSpeed}
        onToggleMuted={toggleMuted}
        onStart={start}
      />
    )
  }

  return (
    <PlayScreen
      key={round.attempt}
      picture={round.picture}
      speed={speed}
      muted={isMuted}
      onToggleMuted={toggleMuted}
      onWin={handleWin}
      onHome={() => setRound(null)}
      onRetry={() => start(round.picture)}
      onNext={() => startNext(round.picture)}
    />
  )
}
