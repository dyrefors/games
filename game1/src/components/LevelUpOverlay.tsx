interface LevelUpOverlayProps {
  level: number
}

export function LevelUpOverlay({ level }: LevelUpOverlayProps) {
  return (
    <div className="overlay" data-testid="level-up-overlay">
      <div className="overlay-card">
        <div className="overlay-icon">🎉</div>
        <h2>Level {level}!</h2>
        <p>Things are getting faster…</p>
      </div>
    </div>
  )
}
