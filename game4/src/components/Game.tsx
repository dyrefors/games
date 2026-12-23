import { useCallback, useState } from 'react'
import type { Level } from '../types/game.ts'
import { LEVELS } from '../constants/levels.ts'
import { loadMuted, loadProgress, saveMuted, saveStars } from '../utils/storage.ts'
import { setMuted } from '../utils/sounds.ts'
import { PlayScreen } from './PlayScreen.tsx'
import { StartScreen } from './StartScreen.tsx'

interface Round {
  level: Level
  /** New key for every attempt, so a round always starts clean */
  attempt: number
}

export function Game() {
  const [round, setRound] = useState<Round | null>(null)
  const [lastPlayed, setLastPlayed] = useState<number | null>(null)
  const [progress, setProgress] = useState(loadProgress)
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

  const start = (level: Level) => {
    setLastPlayed(level.id)
    setRound(r => ({ level, attempt: (r?.attempt ?? 0) + 1 }))
  }

  const handleWin = useCallback((levelId: number, stars: number) => {
    setProgress(p => saveStars(p, levelId, stars))
  }, [])

  if (!round) {
    return (
      <StartScreen
        progress={progress}
        lastPlayed={lastPlayed}
        muted={isMuted}
        onToggleMuted={toggleMuted}
        onStart={start}
      />
    )
  }

  const index = LEVELS.indexOf(round.level)
  return (
    <PlayScreen
      key={round.attempt}
      level={round.level}
      isLast={index === LEVELS.length - 1}
      muted={isMuted}
      onToggleMuted={toggleMuted}
      onWin={handleWin}
      onHome={() => setRound(null)}
      onRetry={() => start(round.level)}
      onNext={() => start(LEVELS[index + 1])}
    />
  )
}
